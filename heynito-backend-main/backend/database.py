import os
from sqlalchemy import create_engine
from sqlalchemy.orm import DeclarativeBase, sessionmaker

from backend.config import DATABASE_URL

# Engine database connections manage karta hai
engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True,      # Dead connection detect karke restart karega
    pool_size=int(os.getenv("DB_POOL_SIZE", "30")),            # 30 active persistent database connections (override via .env for free tier)
    max_overflow=int(os.getenv("DB_MAX_OVERFLOW", "50")),      # Heavy load par extra temporary connections
    pool_recycle=1800,       # 30 min me stale connections renew( recycle ) karega
    pool_timeout=45          # 45 sec se zyada wait nahi karwayega
)

# Database operations ke liye sessions create karta hai
SessionLocal = sessionmaker(
    bind=engine,
    autoflush=False,
    expire_on_commit=False
)

# Saare database models isi Base ko inherit karenge
class Base(DeclarativeBase):
    pass