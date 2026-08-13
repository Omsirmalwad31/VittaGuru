from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List, Dict, Any
from datetime import datetime

# User Schemas
class UserBase(BaseModel):
    username: str
    email: EmailStr
    profile_data: Optional[Dict[str, Any]] = None

class UserCreate(UserBase):
    pass

class UserUpdate(BaseModel):
    profile_data: Optional[Dict[str, Any]] = None

class UserResponse(UserBase):
    id: int
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

# Chat Message Schemas
class ChatMessageCreate(BaseModel):
    user_id: Optional[int] = None
    session_id: str
    message: str
    response: Optional[str] = None
    message_type: Optional[str] = "text"
    metadata: Optional[Dict[str, Any]] = None

class ChatMessageResponse(ChatMessageCreate):
    id: int
    created_at: datetime
    
    class Config:
        from_attributes = True

class ChatRequest(BaseModel):
    user_id: Optional[int] = None
    session_id: str
    message: str
    persona_type: Optional[str] = "advisor"

class ChatResponse(BaseModel):
    response: str
    session_id: str
    message_id: int
    metadata: Optional[Dict[str, Any]] = None

# Threat Log Schemas
class ThreatLogCreate(BaseModel):
    user_id: Optional[int] = None
    threat_type: str
    threat_level: str
    description: Optional[str] = None
    recommendations: Optional[str] = None

class ThreatLogResponse(ThreatLogCreate):
    id: int
    detected_at: datetime
    
    class Config:
        from_attributes = True

class ThreatDetectionRequest(BaseModel):
    user_id: Optional[int] = None
    content: str
    context: Optional[Dict[str, Any]] = None

class ThreatDetectionResponse(BaseModel):
    threat_detected: bool
    threat_type: Optional[str] = None
    threat_level: Optional[str] = None
    description: Optional[str] = None
    recommendations: Optional[str] = None

# Education Progress Schemas
class EducationProgressCreate(BaseModel):
    user_id: int
    course_id: str
    lesson_id: str
    progress: int = 0
    completed: bool = False

class EducationProgressUpdate(BaseModel):
    progress: int
    completed: Optional[bool] = None

class EducationProgressResponse(EducationProgressCreate):
    id: int
    started_at: Optional[datetime] = None
    completed_at: Optional[datetime] = None
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

class LessonDataRequest(BaseModel):
    course_id: str
    lesson_id: str

class LessonDataResponse(BaseModel):
    id: str
    title: str
    content: str
    duration: int
    difficulty: str
    resources: Optional[List[Dict[str, str]]] = None

# User Persona Schemas
class UserPersonaCreate(BaseModel):
    persona_type: str
    data: Optional[Dict[str, Any]] = None

class UserPersonaResponse(UserPersonaCreate):
    id: int
    user_id: int
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

# Health Check Response
class HealthCheckResponse(BaseModel):
    status: str
    service: str
    demo_mode: bool
    database: str
    gemini_available: bool
    groq_available: bool
