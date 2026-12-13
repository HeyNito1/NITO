"""Web search and smart query routing pipeline (Rule Router + Semantic Router + SLM Split + Parallel.ai)."""

import os
import re
import logging
from functools import lru_cache
import numpy as np
from parallel import Parallel
from langchain_openai import ChatOpenAI
from langchain_core.tools import tool

from backend.config import GROQ_API_KEY
from backend.embeddings import get_embedding_model

logger = logging.getLogger(__name__)

_parallel_api_key = os.getenv("PARALLEL_API_KEY")
parallel_client = Parallel(api_key=_parallel_api_key) if _parallel_api_key else None

SLM_MODEL_NAME = "openai/gpt-oss-20b"
BIG_MODEL_NAME = "openai/gpt-oss-120b"

GREETING_PATTERN = re.compile(
    r"^(hi|hello|hey|hii|namaste|thanks|thank you|bye)[!.\s]*$", re.I
)
WEB_KEYWORDS_PATTERN = re.compile(
    r"\b(price|cost|today|latest|news|weather|score|live|stock|current|2026|cheapest)\b", re.I
)

ROUTE_EXAMPLES = {
    "web_search": [
        "What is the current price of iPhone in India?",
        "Who won the cricket match yesterday?",
        "Latest news and updates today",
        "What is the weather forecast right now?",
        "Current stock price and market updates",
        "Which phone is cheapest right now?",
    ],
    "direct_chat": [
        "Explain how photosynthesis works",
        "Write a Python function to reverse a string",
        "What is the difference between a list and a tuple?",
        "Solve 25 multiplied by 4",
        "Summarize object oriented programming concepts",
        "How does HTTP work?",
    ],
}


@lru_cache(maxsize=4)
def _get_groq_llm(model_name: str) -> ChatOpenAI:
    """Return a cached ChatOpenAI client for Groq to reuse HTTP connections."""
    if not GROQ_API_KEY:
        raise ValueError("GROQ_API_KEY is missing in .env")
    return ChatOpenAI(
        model=model_name,
        api_key=GROQ_API_KEY,
        base_url="https://api.groq.com/openai/v1",
        temperature=0,
        timeout=30.0,
        max_retries=2,
    )


def _extract_tokens(response) -> tuple[int, int]:
    usage = getattr(response, "usage_metadata", None) or {}
    if usage:
        return usage.get("input_tokens", 0), usage.get("output_tokens", 0)
    token_usage = response.response_metadata.get("token_usage", {})
    return token_usage.get("prompt_tokens", 0), token_usage.get("completion_tokens", 0)


@lru_cache(maxsize=1)
def _get_route_vectors() -> dict[str, np.ndarray]:
    """Load embedding model lazily on first request and cache normalized intent vectors."""
    embed_model = get_embedding_model()
    return {
        route: embed_model.encode(examples, normalize_embeddings=True)
        for route, examples in ROUTE_EXAMPLES.items()
    }


def classify_intent_semantic(query: str, threshold: float = 0.35) -> tuple[str, float]:
    """Classify query intent in ~10-20ms using vectorized cosine similarity."""
    embed_model = get_embedding_model()
    route_vectors = _get_route_vectors()
    query_vec = embed_model.encode([query], normalize_embeddings=True)[0]

    best_route = "uncertain"
    best_score = -1.0

    for route, example_vecs in route_vectors.items():
        # Vectors are normalized, so dot product equals cosine similarity
        max_sim = float(np.max(example_vecs @ query_vec))
        if max_sim > best_score:
            best_score = max_sim
            best_route = route

    if best_score < threshold:
        return "uncertain", best_score
    return best_route, best_score


def _search_parallel_context(objective: str, queries: list[str]) -> str:
    """Run parallel web search via Parallel.ai and return formatted excerpts."""
    if not parallel_client:
        return "Web search is unavailable because PARALLEL_API_KEY is missing."

    try:
        response = parallel_client.search(
            objective=objective,
            search_queries=queries[:3],
        )
    except Exception as exc:
        logger.warning("Parallel.ai search failed: %s", exc)
        return "Live web search failed temporarily."

    if not response.results:
        return "No relevant results found on the web."

    return "\n\n---\n\n".join(
        f"Title: {res.title}\nURL: {res.url}\nContent:\n{' '.join(res.excerpts[:2])}"
        for res in response.results[:6]
    )


def _answer_with_web_context(
    big_writer: ChatOpenAI,
    query: str,
    context: str,
    recent_history: list[dict],
    prior_tokens: tuple[int, int] = (0, 0),
) -> dict:
    """Generate the final grounded answer from fetched web context using the Big Model."""
    messages = [
        *recent_history,
        {
            "role": "user",
            "content": (
                "Answer the user's question accurately using the web data below.\n\n"
                f"Web Data:\n{context}\n\n"
                f"Question: {query}"
            ),
        },
    ]
    response = big_writer.invoke(messages)
    in_tok, out_tok = _extract_tokens(response)
    return {
        "reply": response.content,
        "input_tokens": prior_tokens[0] + in_tok,
        "output_tokens": prior_tokens[1] + out_tok,
        "model": BIG_MODEL_NAME,
    }


@tool
def parallel_web_search(objective: str, search_queries: list[str]) -> str:
    """
    Search multiple web queries in parallel using Parallel.ai and return clean excerpts.
    Use this ONLY when live, current, or real-time internet data is required.
    """
    return _search_parallel_context(objective, search_queries)


@tool
def _plan_web_search(objective: str, search_queries: list[str]) -> str:
    """Call this ONLY when live or current internet information is required."""
    return "planned"


def smart_web_chat(query: str, chat_history: list[dict] | None = None) -> dict:
    """
    Route and answer user queries across 3 cost-optimized layers:
    1. Zero-cost Regex Rules (greetings + obvious live web keywords)
    2. Semantic Router (~15ms local embeddings)
    3. SLM (20B) query planning + Parallel.ai search + Big Model (120B) final answer
    """
    text = query.strip()
    recent_history = (chat_history or [])[-6:]

    # Layer 1A: Zero-cost Greeting Rule
    if GREETING_PATTERN.match(text):
        logger.info("Route: RULE_GREETING")
        return {
            "reply": "Hello! How can I help you today?",
            "input_tokens": 0,
            "output_tokens": 0,
            "model": "rule-router",
        }

    big_writer = _get_groq_llm(BIG_MODEL_NAME)

    # Layer 1B: Fast Regex Web Rule for single-topic live queries (skip embedding + SLM)
    is_comparison = bool(re.search(r"\b(vs|compare|cheapest|or)\b|,", text, re.I))
    if WEB_KEYWORDS_PATTERN.search(text) and not is_comparison:
        logger.info("Route: RULE_WEB_SEARCH")
        context = _search_parallel_context(objective=text, queries=[text])
        return _answer_with_web_context(big_writer, text, context, recent_history)

    # Layer 2: Semantic Router
    route, score = classify_intent_semantic(text)
    logger.info("Route: SEMANTIC -> %s (score=%.2f)", route, score)

    if route == "direct_chat":
        messages = [*recent_history, {"role": "user", "content": text}]
        response = big_writer.invoke(messages)
        in_tok, out_tok = _extract_tokens(response)
        return {
            "reply": response.content,
            "input_tokens": in_tok,
            "output_tokens": out_tok,
            "model": BIG_MODEL_NAME,
        }

    if route == "web_search":
        context = _search_parallel_context(objective=text, queries=[text])
        return _answer_with_web_context(big_writer, text, context, recent_history)

    # Layer 3: Uncertain -> SLM (20B) plans search queries or answers directly
    slm_planner = _get_groq_llm(SLM_MODEL_NAME).bind_tools([_plan_web_search])
    slm_messages = [
        {
            "role": "system",
            "content": (
                "Decide if the user needs live web search. "
                "If yes, call '_plan_web_search' with 1-3 short search queries. "
                "If not, reply directly."
            ),
        },
        *recent_history,
        {"role": "user", "content": text},
    ]
    slm_response = slm_planner.invoke(slm_messages)
    slm_in, slm_out = _extract_tokens(slm_response)

    if slm_response.tool_calls:
        args = slm_response.tool_calls[0]["args"]
        context = _search_parallel_context(
            objective=args.get("objective", text),
            queries=args.get("search_queries", [text]),
        )
        return _answer_with_web_context(
            big_writer,
            text,
            context,
            recent_history,
            prior_tokens=(slm_in, slm_out),
        )

    return {
        "reply": slm_response.content,
        "input_tokens": slm_in,
        "output_tokens": slm_out,
        "model": SLM_MODEL_NAME,
    }
