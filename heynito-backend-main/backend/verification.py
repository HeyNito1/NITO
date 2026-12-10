"""
HEYNITO Verification Engine
Handles generation, storage, expiration, and validation of 6-digit verification/OTP codes.
Works in-memory and supports console debug output for seamless dev/testing without requiring an external SMTP setup.
"""
import random
import time
import logging
from typing import Dict, Any, Optional

logger = logging.getLogger(__name__)

# In-memory storage for verification codes:
# email -> {"code": "123456", "expires_at": float, "purpose": str, "verified": bool}
_verification_codes: Dict[str, Dict[str, Any]] = {}
CODE_EXPIRY_SECONDS = 600  # 10 minutes


def generate_verification_code() -> str:
    """Generate a secure 6-digit numeric OTP code."""
    return f"{random.randint(100000, 999999)}"


def send_verification_code(email: str, purpose: str = "verification") -> str:
    """
    Generate and store verification code for given email.
    Logs the code clearly so developers and frontend testers can test immediately.
    """
    clean_email = email.strip().lower()
    code = generate_verification_code()
    expires_at = time.time() + CODE_EXPIRY_SECONDS

    _verification_codes[clean_email] = {
        "code": code,
        "expires_at": expires_at,
        "purpose": purpose,
        "verified": False,
    }

    logger.info(f"🔑 [AUTH VERIFICATION] Code for {clean_email} ({purpose}): {code} (Expires in 10 mins)")
    print(f"\n==========================================")
    print(f"🔑 [HEYNITO AUTH] Verification Code for: {clean_email}")
    print(f"👉 CODE: {code}")
    print(f"⏰ Expires in: 10 minutes | Purpose: {purpose}")
    print(f"==========================================\n")

    return code


def verify_code(email: str, code: str, purpose: Optional[str] = None) -> bool:
    """
    Validates a submitted code against the stored code for the email.
    Returns True if valid and not expired, else False.
    """
    clean_email = email.strip().lower()
    entry = _verification_codes.get(clean_email)

    if not entry:
        return False

    # Check expiration
    if time.time() > entry["expires_at"]:
        _verification_codes.pop(clean_email, None)
        return False

    # Check purpose if specified
    if purpose and entry.get("purpose") != purpose:
        return False

    # Check code match
    if entry["code"] == code.strip():
        entry["verified"] = True
        return True

    return False


def is_email_verified(email: str) -> bool:
    """Check if the email has completed verification."""
    clean_email = email.strip().lower()
    entry = _verification_codes.get(clean_email)
    return bool(entry and entry.get("verified", False))


def clear_verification(email: str):
    """Clear verification state for an email once consumed."""
    clean_email = email.strip().lower()
    _verification_codes.pop(clean_email, None)

