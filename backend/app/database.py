from sqlalchemy import create_engine, event, inspect
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
from typing import Generator
from app.config import settings
import logging

logger = logging.getLogger(__name__)

# Create database engine
engine = create_engine(
    settings.DATABASE_URL,
    echo=settings.SQLALCHEMY_ECHO,
    pool_size=settings.SQLALCHEMY_POOL_SIZE,
    pool_recycle=settings.SQLALCHEMY_POOL_RECYCLE,
    pool_pre_ping=settings.SQLALCHEMY_POOL_PRE_PING,
)

# Create session factory
SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
)

# Base class for all database models
Base = declarative_base()

# Test database connection
@event.listens_for(engine, "first_connect")
def first_connect(dbapi_conn, connection_record):
    cursor = dbapi_conn.cursor()
    cursor.execute("SELECT 1")
    cursor.close()
    logger.info("✓ Database connection successful")

def get_db() -> Generator[Session, None, None]:
    """Dependency for FastAPI routes to get database session"""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

async def init_db():
    """Initialize database - create all tables if the database permits it."""
    try:
        inspector = inspect(engine)
        existing_tables = inspector.get_table_names()
        if not existing_tables:
            Base.metadata.create_all(bind=engine, checkfirst=True)
            logger.info("✓ Database tables created successfully")
        else:
            logger.info("✓ Database already has tables, skipping creation")
    except Exception as e:
        message = str(e).lower()
        if 'super-read-only' in message or 'read-only' in message:
            logger.warning("⚠ Database is read-only; table creation was skipped. Ensure the schema exists before deployment.")
        else:
            logger.error(f"✗ Failed to create database tables: {e}")
            raise
