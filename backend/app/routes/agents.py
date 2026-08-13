from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas import ChatRequest, ChatResponse, ChatMessageResponse
from app.services.db_service import UserService, ChatService, PersonaService
from app.services.llm import GeminiService, GroqService, is_gemini_available, is_groq_available
from app.config import settings
import uuid

router = APIRouter(prefix="/api/agents", tags=["agents"])

@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest, db: Session = Depends(get_db)):
    """
    Chat with an agent (advisor, coordinator, educator, nudge, profile)
    Migrated from Node.js backend
    """
    try:
        # Get or create user
        user = None
        if request.user_id:
            user = UserService.get_user(db, request.user_id)
        
        # Get user's persona
        persona = None
        if user:
            persona = PersonaService.get_persona(db, user.id, request.persona_type)
        
        # Generate response using LLM
        prompt = f"[{request.persona_type.upper()}] {request.message}"
        
        response_text = "Demo response"
        if is_gemini_available() and not settings.DEMO_MODE:
            llm = GeminiService(settings.GEMINI_API_KEY)
            response_text = await llm.generate_response(prompt)
        elif is_groq_available() and not settings.DEMO_MODE:
            llm = GroqService(settings.GROQ_API_KEY)
            response_text = await llm.generate_response(prompt)
        
        # Save to database
        chat_msg = ChatService.save_message(
            db=db,
            user_id=request.user_id,
            session_id=request.session_id,
            message=request.message,
            response=response_text,
            message_type="agent_response",
            metadata={"persona_type": request.persona_type}
        )
        
        return ChatResponse(
            response=response_text,
            session_id=request.session_id,
            message_id=chat_msg.id,
            metadata={"persona_type": request.persona_type}
        )
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/chat/history/{session_id}", response_model=list[ChatMessageResponse])
async def get_chat_history(session_id: str, limit: int = 50, db: Session = Depends(get_db)):
    """Get chat history for a session"""
    try:
        messages = ChatService.get_chat_history(db, session_id, limit)
        return messages
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/chat/sessions/{user_id}")
async def get_user_sessions(user_id: int, limit: int = 20, db: Session = Depends(get_db)):
    """Get user's chat sessions"""
    try:
        sessions = ChatService.get_user_sessions(db, user_id, limit)
        return {"sessions": [s[0] for s in sessions]}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/profile")
async def save_profile(request: dict, db: Session = Depends(get_db)):
    """
    Save user profile/persona
    Migrated from Node.js backend
    """
    try:
        user_id = request.get("user_id")
        if not user_id:
            raise HTTPException(status_code=400, detail="user_id required")
        
        user = UserService.get_user(db, user_id)
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
        
        persona_type = request.get("persona_type", "default")
        persona_data = request.get("data", {})
        
        persona = PersonaService.save_persona(db, user.id, persona_type, persona_data)
        return {"success": True, "persona_id": persona.id}
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/agents-list")
async def list_agents():
    """List available agents"""
    return {
        "agents": [
            {"id": "advisor", "name": "Financial Advisor", "description": "Provides financial guidance"},
            {"id": "coordinator", "name": "Coordinator", "description": "Coordinates information"},
            {"id": "educator", "name": "Educator", "description": "Educational content provider"},
            {"id": "nudge", "name": "Nudge Agent", "description": "Provides helpful nudges"},
            {"id": "profile", "name": "Profile Agent", "description": "Manages user profile"},
        ]
    }
