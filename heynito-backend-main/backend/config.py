import os
from dotenv import load_dotenv

load_dotenv()  # env variables loaded 

DATABASE_URL = os.getenv("DATABASE_URL")

# API Keys
GROQ_API_KEY = os.getenv("GROQ_API_KEY")
OPENROUTER_API_KEY = os.getenv("OPENROUTER_API_KEY")
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

# Universal fallback: If developer only has 1 OpenRouter or Groq key, use it for all
universal_llm_key = (
    OPENROUTER_API_KEY or 
    os.getenv("LLAMA_API_KEY") or 
    GROQ_API_KEY or 
    OPENAI_API_KEY
)

LLAMA_API_KEY = os.getenv("LLAMA_API_KEY") or universal_llm_key
DEEPSEEK_API_KEY = os.getenv("DEEPSEEK_API_KEY") or universal_llm_key
MIMO_API_KEY = os.getenv("MIMO_API_KEY") or universal_llm_key
SARVAM_API_KEY = os.getenv("SARVAM_API_KEY") or universal_llm_key

JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY")

RAZORPAY_KEY_ID = os.getenv("RAZORPAY_KEY_ID")
RAZORPAY_KEY_SECRET = os.getenv("RAZORPAY_KEY_SECRET")
RAZORPAY_WEBHOOK_SECRET = os.getenv("RAZORPAY_WEBHOOK_SECRET")

STRIPE_SECRET_KEY = os.getenv("STRIPE_SECRET_KEY")
STRIPE_WEBHOOK_SECRET = os.getenv("STRIPE_WEBHOOK_SECRET")

# If these aren't given then the app will not start ! 
required_settings = {
    "DATABASE_URL": DATABASE_URL,
    "JWT_SECRET_KEY": JWT_SECRET_KEY   
}

# Ensure at least ONE LLM API key exists so chat won't crash with 502
has_llm_key = bool(
    GROQ_API_KEY or OPENROUTER_API_KEY or LLAMA_API_KEY or DEEPSEEK_API_KEY or OPENAI_API_KEY
)
if not has_llm_key:
    # Warning instead of hard crash on import, so migrations/tests can run
    print("⚠️ WARNING: No LLM API Key found in .env! (Set OPENROUTER_API_KEY, GROQ_API_KEY, or DEEPSEEK_API_KEY)")

for name, value in required_settings.items():
    if not value:
        raise ValueError(f"{name} missing in .env")
