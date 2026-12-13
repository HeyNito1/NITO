import os
from dotenv import load_dotenv
from parallel import Parallel
from langchain_openai import ChatOpenAI
from langchain_core.tools import tool
from langchain_core.prompts import ChatPromptTemplate, MessagesPlaceholder
from langchain_classic.agents import create_openai_tools_agent, AgentExecutor

load_dotenv()

parallel_client = Parallel(api_key=os.getenv("PARALLEL_API_KEY"))

@tool
def parallel_web_search(objective: str, search_queries: list[str]) -> str:
    """
    Use Parallel.ai to search multiple web queries in parallel and get clean excerpts.
    - objective: What information you are trying to find.
    - search_queries: List of 1 to 3 short search queries.
    """
    response = parallel_client.search(
        objective=objective,
        search_queries=search_queries[:3],
    )

    if not response.results:
        return "No results found."

    output = []
    for res in response.results[:6]:
        excerpts_text = "\n".join(res.excerpts[:2])
        output.append(f"Title: {res.title}\nURL: {res.url}\nContent:\n{excerpts_text}")

    return "\n\n---\n\n".join(output)


llm = ChatOpenAI(
    model="openai/gpt-oss-120b",
    api_key=os.getenv("GROQ_API_KEY"),
    base_url="https://api.groq.com/openai/v1",
    temperature=0,
)
tools = [parallel_web_search]

prompt = ChatPromptTemplate.from_messages([
    (
        "system",
        "You are a helpful AI assistant. "
        "If you already know the answer, reply directly WITHOUT calling tools. "
        "For live/latest web info, call 'parallel_web_search' ONCE with clear search_queries. "
        "Do NOT repeat similar searches."
    ),
    ("user", "{input}"),
    MessagesPlaceholder(variable_name="agent_scratchpad"),
])

agent = create_openai_tools_agent(llm, tools, prompt)
executor = AgentExecutor(agent=agent, tools=tools, verbose=True, max_iterations=4)


if __name__ == "__main__":
    while True:
        user_q = input("\nSawaal poocho (exit ke liye 'q'): ")
        if user_q.lower() == "q":
            break
        response = executor.invoke({"input": user_q})
        print("\nFinal Answer:\n", response["output"])