import os
import time
import numpy as np
from dotenv import load_dotenv
from parallel import Parallel
from langchain_openai import ChatOpenAI

from backend.embeddings import get_embedding_model
from step4_parallel_ai import executor
from step5_rule_router import GREETING_PATTERN, direct_web_answer

load_dotenv()

parallel_client = Parallel(api_key=os.getenv("PARALLEL_API_KEY"))

llm = ChatOpenAI(
    model="openai/gpt-oss-120b",
    api_key=os.getenv("GROQ_API_KEY"),
    base_url="https://api.groq.com/openai/v1",
    temperature=0,
)

# 1. Sample intents for each route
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

# 2. Load local embedding model once and pre-compute route vectors
print("Loading embedding model...")
embed_model = get_embedding_model()

ROUTE_VECTORS = {
    route: embed_model.encode(examples)
    for route, examples in ROUTE_EXAMPLES.items()
}


def cosine_similarity(vec_a: np.ndarray, vec_b: np.ndarray) -> float:
    """Compute cosine similarity between two vectors."""
    return float(np.dot(vec_a, vec_b) / (np.linalg.norm(vec_a) * np.linalg.norm(vec_b)))


def classify_intent_semantic(query: str, threshold: float = 0.35) -> tuple[str, float]:
    """
    Match user query against route examples using embeddings (~10-20ms).
    Returns (best_route, similarity_score).
    """
    query_vec = embed_model.encode([query])[0]

    best_route = "uncertain"
    best_score = -1.0

    for route, example_vecs in ROUTE_VECTORS.items():
        # Pick the highest similarity score among examples in this route
        max_sim = max(cosine_similarity(query_vec, ex_vec) for ex_vec in example_vecs)
        if max_sim > best_score:
            best_score = max_sim
            best_route = route

    if best_score < threshold:
        return "uncertain", best_score

    return best_route, best_score


def smart_route_and_answer(user_q: str) -> str:
    text = user_q.strip()

    # Layer 1: Zero-cost Regex for greetings
    if GREETING_PATTERN.match(text):
        print("[Layer 1: RULE - GREETING | $0 Cost]")
        return "Hello! How can I help you today?"

    # Layer 2: Semantic Router (~10-20ms, zero LLM cost)
    t0 = time.perf_counter()
    route, score = classify_intent_semantic(text)
    route_ms = (time.perf_counter() - t0) * 1000
    print(f"[Layer 2: SEMANTIC ROUTER -> {route.upper()} (score={score:.2f}, time={route_ms:.1f}ms)]")

    if route == "web_search":
        return direct_web_answer(text)

    if route == "direct_chat":
        return llm.invoke(text).content

    # Layer 3: Uncertain -> Let full Orchestrator decide
    print("[Layer 3: ORCHESTRATOR FALLBACK]")
    return executor.invoke({"input": text})["output"]


if __name__ == "__main__":
    while True:
        user_q = input("\nAsk a question ('q' to exit): ")
        if user_q.lower() == "q":
            break
        ans = smart_route_and_answer(user_q)
        print("\nAnswer:\n", ans)