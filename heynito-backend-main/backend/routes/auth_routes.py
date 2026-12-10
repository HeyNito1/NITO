from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy import select
from typing import Optional

from backend.auth import hash_password, verify_password, create_access_token
from backend.database import SessionLocal
from backend.models import User
from backend.verification import (
    send_verification_code,
    verify_code as verify_auth_code,
    clear_verification,
    is_email_verified
)

router = APIRouter(prefix="/auth", tags=["Authentication"]) # every api of authentication will 
# come with prefix /auth and Authentication tag ke under come all auth apis


# ---------------- SCHEMAS ----------------
class SignupRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    code: Optional[str] = None  # Optional verification code if frontend enforces verification at signup


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1, max_length=128)


class SendCodeRequest(BaseModel):
    email: EmailStr
    purpose: str = "verification"  # "verification", "signup", "reset_password"


class VerifyCodeRequest(BaseModel):
    email: EmailStr
    code: str = Field(min_length=4, max_length=10)
    purpose: Optional[str] = None


class ResendCodeRequest(BaseModel):
    email: EmailStr
    purpose: str = "verification"


class ResetPasswordRequest(BaseModel):
    email: EmailStr
    code: str = Field(min_length=4, max_length=10)
    new_password: str = Field(min_length=8, max_length=128)


# ---------------- AUTH ROUTES ----------------

@router.post("/signup", status_code=201)
def signup(request: SignupRequest):
    with SessionLocal() as session: # to check in the db -- that user pehle se toh ni exist in the db 
        existing_user = session.scalar(
            select(User).where(User.email == str(request.email).lower())
        )

        if existing_user:
            raise HTTPException(
                status_code=409,
                detail="Email already registered"
            )

        # Agar frontend ne signup ke sath code pass kiya ho toh check karo
        if request.code:
            is_valid = verify_auth_code(str(request.email), request.code, purpose="signup") or \
                       verify_auth_code(str(request.email), request.code)
            if not is_valid:
                raise HTTPException(
                    status_code=400,
                    detail="Invalid or expired verification code"
                )
            clear_verification(str(request.email))

        user = User(
            id=str(__import__("uuid").uuid4()),
            email=str(request.email).lower(),
            password_hash=hash_password(request.password)
        )

        try:
            session.add(user)  # in the database adding 
            session.commit()
            session.refresh(user)
        except Exception:
            session.rollback()
            raise HTTPException(
                status_code=500,
                detail="Could not create account"
            )

        token = create_access_token(user.id)
        return {
            "message": "Account created successfully",
            "user_id": user.id,
            "email": user.email,
            "access_token": token,
            "token_type": "bearer"
        }


@router.post("/login")
def login(request: LoginRequest):
    with SessionLocal() as session:
        user = session.scalar(
            select(User).where(
                User.email == str(request.email).lower()
            )
        )

        if user is None or not verify_password( request.password, user.password_hash ):
            raise HTTPException(
                status_code=401,
                detail="Invalid email or password"
            )

        token = create_access_token(user.id) # issueing the JWT token ! 

        return {
            "access_token": token,
            "token_type": "bearer", # to tell request ke sath JWT token aaya h 
            "expires_in": 3600 # 60 minutes 
        }


# ---------------- VERIFICATION ROUTES ----------------

@router.post("/send-verification-code")
@router.post("/send-code")
def send_code(request: SendCodeRequest):
    """
    User ke email par 6-digit OTP / verification code bhejta hai.
    Dev/testing me console par bhi print hota hai taaki bina SMTP ke smoothly test ho sake.
    """
    code = send_verification_code(email=str(request.email), purpose=request.purpose)
    return {
        "message": "Verification code sent successfully",
        "email": str(request.email).lower(),
        "purpose": request.purpose,
        "expires_in": 600,
        "code": code  # Tester / developer ke ease ke liye response me bhi include kiya hai
    }


@router.post("/verify-code")
@router.post("/verify-email")
def verify_code(request: VerifyCodeRequest):
    """
    Submitted code ko verify karta hai.
    """
    is_valid = verify_auth_code(
        email=str(request.email),
        code=request.code,
        purpose=request.purpose
    )

    if not is_valid:
        raise HTTPException(
            status_code=400,
            detail="Invalid or expired verification code"
        )

    return {
        "message": "Code verified successfully",
        "email": str(request.email).lower(),
        "verified": True
    }


@router.post("/resend-code")
def resend_code(request: ResendCodeRequest):
    """
    Verification code naya generate karke dobara send karta hai.
    """
    code = send_verification_code(email=str(request.email), purpose=request.purpose)
    return {
        "message": "Verification code resent successfully",
        "email": str(request.email).lower(),
        "expires_in": 600,
        "code": code
    }


@router.post("/reset-password")
def reset_password(request: ResetPasswordRequest):
    """
    Verified code ke sath user ka password reset karta hai.
    """
    is_valid = verify_auth_code(
        email=str(request.email),
        code=request.code,
        purpose="reset_password"
    ) or verify_auth_code(email=str(request.email), code=request.code)

    if not is_valid:
        raise HTTPException(
            status_code=400,
            detail="Invalid or expired verification code"
        )

    with SessionLocal() as session:
        user = session.scalar(
            select(User).where(User.email == str(request.email).lower())
        )
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        user.password_hash = hash_password(request.new_password)
        try:
            session.commit()
            clear_verification(str(request.email))
        except Exception:
            session.rollback()
            raise HTTPException(status_code=500, detail="Could not update password")

    return {
        "message": "Password reset successfully. You can now login with your new password.",
        "email": str(request.email).lower()
    }
