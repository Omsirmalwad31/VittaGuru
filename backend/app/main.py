import logging
import uvicorn
from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from app.config import settings
from app.database import init_db, get_db
from app.schemas import HealthCheckResponse
from app.services.llm import is_gemini_available, is_groq_available
from app.routes import agents, education, threat

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Lifespan events
@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    logger.info("Starting VittGuru Python Backend (FastAPI)...")
    try:
        await init_db()
    except Exception as e:
        logger.warning(f"Database initialization warning: {e}")
    
    logger.info(f"✓ Server running on {settings.HOST}:{settings.PORT}")
    logger.info(f"Demo mode: {'ON (mock agents)' if settings.DEMO_MODE else 'OFF (live LLM enabled)'}")
    if not settings.DEMO_MODE:
        logger.info(f"LLM providers: Gemini={'ready' if is_gemini_available() else 'off'}, Groq={'ready' if is_groq_available() else 'off'}")
    
    yield
    
    # Shutdown
    logger.info("Shutting down server...")

# Create FastAPI app
app = FastAPI(
    title="VittGuru API",
    description="Python Backend for VittGuru - Financial Security & Education Platform",
    version="0.1.0",
    lifespan=lifespan
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Health check endpoint
@app.get("/api/health", response_model=HealthCheckResponse)
async def health_check():
    """Health check endpoint"""
    return HealthCheckResponse(
        status="ok",
        service="vittguru-python-backend",
        demo_mode=settings.DEMO_MODE,
        database="connected",
        gemini_available=is_gemini_available(),
        groq_available=is_groq_available(),
    )

# Include routers
app.include_router(agents.router)
app.include_router(education.router)
app.include_router(threat.router)

@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "VittGuru Python Backend (FastAPI)",
        "docs": "/docs",
        "openapi": "/openapi.json"
    }

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host=settings.HOST,
        port=settings.PORT,
        reload=settings.DEBUG,
        log_level="info"
    )
