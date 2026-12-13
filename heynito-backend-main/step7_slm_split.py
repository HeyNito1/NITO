import os
import time
from dotenv import load_dotenv
from parallel import Parallel
from langchain_openai import ChatOpenAI
from langchain_core.tools import tool

from step6_semantic_router import GREETING_PATTERN, classify_intent_semantic

load_dotenv()

parallel_client = Parallel(api_key=os.getenv("PARALLEL_API_KEY"))

# 1. Small Language Model (SLM) -> Fast & cheap for planning/tool-calling
slm_planner = ChatOpenAI(
    model="openai/gpt-oss-20b",
    api_key=os.getenv("GROQ_API_KEY"),
    base_url="https://api.groq.com/openai/v1",
    temperature=0,
)

# 2. Large Model -> High quality for final answer generation
big_writer = ChatOpenAI(
    model="openai/gpt-oss-120b",
    api_key=os.getenv("GROQ_API_KEY"),
    base_url="https://api.groq.com/openai/v1",
    temperature=0,
)


@tool
def plan_web_search(objective: str, search_queries: list[str]) -> str:
    """Call this ONLY when live or current internet information is required."""
    return "planned"


slm_with_tools = slm_planner.bind_tools([plan_web_search])


def run_parallel_and_write(objective: str, queries: list[str], user_q: str) -> str:
    """Fetch web data with Parallel.ai and write final answer using Big Model."""
    print(f"[Parallel.ai] Searching: {queries[:3]}")
    response = parallel_client.search(
        objective=objective,
        search_queries=queries[:3],
    )
    if not response.results:
        return "No relevant results found on the web."

    context = "\n\n".join(
        f"Title: {r.title}\nURL: {r.url}\nContent: {' '.join(r.excerpts[:2])}"
        for r in response.results[:6]
    )

    print("[Big Model 120B] Writing final answer from web data...")
    prompt = (
        "Answer the user's question accurately using ONLY the web data below.\n\n"
        f"Web Data:\n{context}\n\n"
        f"Question: {user_q}"
    )
    return big_writer.invoke(prompt).content


def handle_query(user_q: str) -> str:
    text = user_q.strip()

    # Layer 1: Zero-cost greeting rule
    if GREETING_PATTERN.match(text):
        print("[Layer 1: RULE - GREETING | $0 Cost]")
        return "Hello! How can I help you today?"

    # Layer 2: Semantic Router (~10-20ms, $0 API cost)
    route, score = classify_intent_semantic(text)
    print(f"[Layer 2: SEMANTIC ROUTER -> {route.upper()} (score={score:.2f})]")

    if route == "direct_chat":
        print("[Big Model 120B] Answering directly without search...")
        return big_writer.invoke(text).content

    # Layer 3: SLM (20B) decides exact search queries (or answers simple query directly)
    print("[Layer 3: SLM 20B] Planning query / tool decision...")
    ai_msg = slm_with_tools.invoke(
        [
            (
                "system",
                "Decide if the user needs live web search. "
                "If yes, call 'plan_web_search' with 1-3 short search queries. "
                "If not, reply directly."
            ),
            ("user", text),
        ]
    )

    if ai_msg.tool_calls:
        args = ai_msg.tool_calls[0]["args"]
        return run_parallel_and_write(
            objective=args.get("objective", text),
            queries=args.get("search_queries", [text]),
            user_q=text,
        )

    return ai_msg.content


if __name__ == "__main__":
    while True:
        user_q = input("\nAsk a question ('q' to exit): ")
        if user_q.lower() == "q":
            break
        t0 = time.perf_counter()
        ans = handle_query(user_q)
        print(f"\n[Done in {time.perf_counter() - t0:.2f}s]\n")
        print("Answer:\n", ans)