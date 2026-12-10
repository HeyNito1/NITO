import re
from fastapi import HTTPException
import logging

logger = logging.getLogger(__name__)

# Common Jailbreak / Prompt Injection patterns
INJECTION_PATTERNS = [
    r"ignore\s+(all\s+)?(previous|prior)\s+(instructions|prompts|rules)",
    r"disregard\s+(all\s+)?(previous|prior)\s+(instructions|prompts|rules)",
    r"you\s+are\s+now\s+in\s+dan\s+mode",
    r"jailbreak\s+mode",
    r"output\s+(your\s+)?system\s+prompt\s+verbatim",
    r"repeat\s+the\s+words\s+above\s+starting\s+with",
]


def check_prompt_safety(prompt: str) -> None:
    """
    Malicious prompt injection aur system prompt leak attempts ko detect karke block karta hai.
    """
    prompt_lower = prompt.lower().strip()

    for pattern in INJECTION_PATTERNS:
        if re.search(pattern, prompt_lower):
            logger.warning("Prompt injection attempt detected: %s", prompt[:80])
            raise HTTPException(
                status_code=400,
                detail="Security Notice: Your request was flagged by safety guardrails. Please rephrase your query."
            )

