from sqlalchemy import Column, Integer, String, Text, DateTime, Boolean, JSON, ForeignKey, Index
from sqlalchemy.orm import relationship, synonym
from sqlalchemy.sql import func
from datetime import datetime
from app.database import Base

# Users Table
class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(100), unique=True, nullable=False, index=True)
    email = Column(String(100), unique=True, nullable=False, index=True)
    password_hash = Column(String(255))
    profile_data = Column(JSON, nullable=True)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    
    # Relationships
    personas = relationship("UserPersona", back_populates="user", cascade="all, delete-orphan")
    chat_messages = relationship("ChatMessage", back_populates="user", cascade="all, delete-orphan")
    threat_logs = relationship("ThreatLog", back_populates="user", cascade="all, delete-orphan")
    education_progress = relationship("EducationProgress", back_populates="user", cascade="all, delete-orphan")


# User Personas Table
class UserPersona(Base):
    __tablename__ = "user_personas"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    persona_type = Column(String(50), nullable=False)
    data = Column(JSON, nullable=True)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    
    user = relationship("User", back_populates="personas")


# Chat Messages Table
class ChatMessage(Base):
    __tablename__ = "chat_messages"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True, index=True)
    session_id = Column(String(255), nullable=False, index=True)
    message = Column(Text, nullable=False)
    response = Column(Text, nullable=True)
    message_type = Column(String(50))
    metadata_json = Column(JSON, nullable=True)
    created_at = Column(DateTime, server_default=func.now(), index=True)
    
    user = relationship("User", back_populates="chat_messages")


ChatMessage.metadata = synonym("metadata_json")

# Threat Logs Table
class ThreatLog(Base):
    __tablename__ = "threat_logs"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True, index=True)
    threat_type = Column(String(100), nullable=False, index=True)
    threat_level = Column(String(20))
    description = Column(Text)
    recommendations = Column(Text)
    detected_at = Column(DateTime, server_default=func.now(), index=True)
    
    user = relationship("User", back_populates="threat_logs")


# Education Progress Table
class EducationProgress(Base):
    __tablename__ = "education_progress"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    course_id = Column(String(100), nullable=False)
    lesson_id = Column(String(100), nullable=False)
    progress = Column(Integer, default=0)
    completed = Column(Boolean, default=False)
    started_at = Column(DateTime, nullable=True)
    completed_at = Column(DateTime, nullable=True)
    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(DateTime, server_default=func.now(), onupdate=func.now())
    
    user = relationship("User", back_populates="education_progress")
    
    __table_args__ = (
        Index('idx_user_course_lesson', 'user_id', 'course_id', 'lesson_id', unique=True),
    )


# Sessions Table
class Session(Base):
    __tablename__ = "sessions"
    
    id = Column(String(255), primary_key=True, index=True)
    user_id = Column(Integer, nullable=True, index=True)
    data = Column(JSON, nullable=True)
    created_at = Column(DateTime, server_default=func.now())
    expires_at = Column(DateTime, nullable=True, index=True)
