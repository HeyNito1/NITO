import os
import re
from dotenv import load_dotenv
from parallel import Parallel
from langchain_openai import ChatOpenAI

# Reuse Step 4 agent for fallback queries
from step4_parallel_ai import executor

load_dotenv()

parallel_client = Parallel(api_key=os.getenv("PARALLEL_API_KEY"))

llm = ChatOpenAI(
    model="openai/gpt-oss-120b",
    api_key=os.getenv("GROQ_API_KEY"),
    base_url="https://api.groq.com/openai/v1",
    temperature=0,
)

# Regex rules for fast zero-LLM routing
GREETING_PATTERN = re.compile(r"^(hi|hello|hey|hii|namaste|thanks|thank you|bye)[!.\s]*$", re.I)
WEB_KEYWORDS_PATTERN = re.compile(
    r"\b(price|cost|today|latest|news|weather|score|live|stock|current|2026|cheapest)\b", re.I
)


def direct_web_answer(user_q: str) -> str:
    """Skip orchestrator tool-decision and run Parallel.ai search + final answer directly."""
    response = parallel_client.search(
        objective=user_q,
        search_queries=[user_q],
    )
    if not response.results:
        return "No relevant results found on the web."

    context = "\n\n".join(
        f"Title: {r.title}\nContent: {' '.join(r.excerpts[:2])}"
        for r in response.results[:5]
    )
    prompt = f"Answer the user's question clearly using this web data:\n\n{context}\n\nQuestion: {user_q}"
    return llm.invoke(prompt).content


def route_and_answer(user_q: str) -> str:
    text = user_q.strip()

    # Rule 1: Greeting (Zero AI & Zero Search cost)
    if GREETING_PATTERN.match(text):
        print("[Route: RULE - GREETING | $0 Cost]")
        return "Hello! How can I help you today?"

    # Rule 2: Obvious Web Query (Skip Orchestrator decision, search directly)
    if WEB_KEYWORDS_PATTERN.search(text):
        print("[Route: RULE - DIRECT PARALLEL SEARCH | 1 LLM Call Saved]")
        return direct_web_answer(text)

    # Rule 3: Unclear / Complex Query -> Full Orchestrator Agent
    print("[Route: ORCHESTRATOR FALLBACK]")
    return executor.invoke({"input": text})["output"]


if __name__ == "__main__":
    while True:
        user_q = input("\nAsk a question ('q' to exit): ")
        if user_q.lower() == "q":
            break
        ans = route_and_answer(user_q)
        print("\nAnswer:\n", ans)