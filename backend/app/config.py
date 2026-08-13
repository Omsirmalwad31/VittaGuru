import os
from pathlib import Path
from dotenv import load_dotenv

# Load environment variables from .env in backend, workspace root, or parent directories
def find_dotenv() -> str | None:
    search_dirs = [Path.cwd(), Path(__file__).resolve().parent, Path(__file__).resolve().parents[1], Path(__file__).resolve().parents[2], Path(__file__).resolve().parents[3]]
    for directory in search_dirs:
        env_path = directory / '.env'
        if env_path.exists():
            return str(env_path)
    return None

dotenv_path = find_dotenv()
if dotenv_path:
    load_dotenv(dotenv_path)
else:
    load_dotenv()

class Settings:
    # Database
    DATABASE_URL: str = (
        os.getenv("DATABASE_URL")
        or os.getenv("POSTGRES_URL")
        or "mysql+pymysql://root:2004@localhost:3306/vittguru"
    )
    
    # Server
    PORT: int = int(os.getenv("PYTHON_PORT", "3002"))
    HOST: str = "0.0.0.0"
    DEBUG: bool = os.getenv("DEBUG", "False").lower() == "true"
    NODE_ENV: str = os.getenv("NODE_ENV", "development")
    
    # CORS
    CORS_ORIGINS: list = [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        os.getenv("CLIENT_URL", "http://localhost:5173"),
    ]
    
    # APIs
    GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY", "").strip()
    GROQ_API_KEY: str = os.getenv("GROQ_API_KEY", "").strip()
    SARVAM_API_KEY: str = os.getenv("SARVAM_API_KEY", "").strip()
    OPENAI_API_KEY: str = os.getenv("openAI_API_KEY", "").strip()
    
    # Demo Mode
    DEMO_MODE: bool = (
        os.getenv("DEMO_MODE", "false").lower() == "true"
        if os.getenv("DEMO_MODE")
        else not (GEMINI_API_KEY or GROQ_API_KEY)
    )
    
    # Database ORM Settings
    SQLALCHEMY_ECHO: bool = DEBUG
    SQLALCHEMY_POOL_SIZE: int = 10
    SQLALCHEMY_POOL_RECYCLE: int = 3600
    SQLALCHEMY_POOL_PRE_PING: bool = True
    
    class Config:
        env_file = ".env"

settings = Settings()
