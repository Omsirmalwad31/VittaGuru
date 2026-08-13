import logging
from sqlalchemy.orm import Session
from app.models import User, ChatMessage, ThreatLog, EducationProgress, UserPersona
from datetime import datetime

logger = logging.getLogger(__name__)

class UserService:
    @staticmethod
    def create_user(db: Session, username: str, email: str, profile_data: dict = None) -> User:
        """Create or update user"""
        user = db.query(User).filter(User.email == email).first()
        if user:
            user.profile_data = profile_data
            db.commit()
            return user
        
        user = User(username=username, email=email, profile_data=profile_data)
        db.add(user)
        db.commit()
        db.refresh(user)
        return user
    
    @staticmethod
    def get_user(db: Session, user_id: int) -> User:
        """Get user by ID"""
        return db.query(User).filter(User.id == user_id).first()
    
    @staticmethod
    def get_user_by_email(db: Session, email: str) -> User:
        """Get user by email"""
        return db.query(User).filter(User.email == email).first()

class ChatService:
    @staticmethod
    def save_message(db: Session, user_id: int, session_id: str, message: str, 
                     response: str = None, message_type: str = "text", metadata: dict = None) -> ChatMessage:
        """Save chat message"""
        chat_msg = ChatMessage(
            user_id=user_id,
            session_id=session_id,
            message=message,
            response=response,
            message_type=message_type,
            metadata_json=metadata
        )
        db.add(chat_msg)
        db.commit()
        db.refresh(chat_msg)
        return chat_msg
    
    @staticmethod
    def get_chat_history(db: Session, session_id: str, limit: int = 50) -> list:
        """Get chat history for a session"""
        return db.query(ChatMessage).filter(
            ChatMessage.session_id == session_id
        ).order_by(ChatMessage.created_at.desc()).limit(limit).all()
    
    @staticmethod
    def get_user_sessions(db: Session, user_id: int, limit: int = 20) -> list:
        """Get user's chat sessions"""
        return db.query(ChatMessage.session_id).filter(
            ChatMessage.user_id == user_id
        ).distinct().order_by(ChatMessage.created_at.desc()).limit(limit).all()

class ThreatService:
    @staticmethod
    def log_threat(db: Session, user_id: int, threat_type: str, threat_level: str,
                   description: str = None, recommendations: str = None) -> ThreatLog:
        """Log a threat"""
        threat = ThreatLog(
            user_id=user_id,
            threat_type=threat_type,
            threat_level=threat_level,
            description=description,
            recommendations=recommendations
        )
        db.add(threat)
        db.commit()
        db.refresh(threat)
        return threat
    
    @staticmethod
    def get_user_threats(db: Session, user_id: int, limit: int = 100) -> list:
        """Get threat history for user"""
        return db.query(ThreatLog).filter(
            ThreatLog.user_id == user_id
        ).order_by(ThreatLog.detected_at.desc()).limit(limit).all()
    
    @staticmethod
    def get_threats_by_type(db: Session, threat_type: str, limit: int = 50) -> list:
        """Get threats by type"""
        return db.query(ThreatLog).filter(
            ThreatLog.threat_type == threat_type
        ).order_by(ThreatLog.detected_at.desc()).limit(limit).all()

class EducationService:
    @staticmethod
    def update_progress(db: Session, user_id: int, course_id: str, lesson_id: str,
                       progress: int = 0, completed: bool = False) -> EducationProgress:
        """Update lesson progress"""
        edu_progress = db.query(EducationProgress).filter(
            EducationProgress.user_id == user_id,
            EducationProgress.course_id == course_id,
            EducationProgress.lesson_id == lesson_id
        ).first()
        
        if edu_progress:
            edu_progress.progress = progress
            edu_progress.completed = completed
            if completed and not edu_progress.completed_at:
                edu_progress.completed_at = datetime.utcnow()
        else:
            edu_progress = EducationProgress(
                user_id=user_id,
                course_id=course_id,
                lesson_id=lesson_id,
                progress=progress,
                completed=completed,
                started_at=datetime.utcnow(),
                completed_at=datetime.utcnow() if completed else None
            )
            db.add(edu_progress)
        
        db.commit()
        db.refresh(edu_progress)
        return edu_progress
    
    @staticmethod
    def get_course_progress(db: Session, user_id: int, course_id: str) -> list:
        """Get user's progress in a course"""
        return db.query(EducationProgress).filter(
            EducationProgress.user_id == user_id,
            EducationProgress.course_id == course_id
        ).all()
    
    @staticmethod
    def get_completed_lessons(db: Session, user_id: int) -> list:
        """Get completed lessons for user"""
        return db.query(EducationProgress).filter(
            EducationProgress.user_id == user_id,
            EducationProgress.completed == True
        ).order_by(EducationProgress.completed_at.desc()).all()

class PersonaService:
    @staticmethod
    def save_persona(db: Session, user_id: int, persona_type: str, persona_data: dict) -> UserPersona:
        """Save user persona"""
        persona = db.query(UserPersona).filter(
            UserPersona.user_id == user_id,
            UserPersona.persona_type == persona_type
        ).first()
        
        if persona:
            persona.data = persona_data
        else:
            persona = UserPersona(
                user_id=user_id,
                persona_type=persona_type,
                data=persona_data
            )
            db.add(persona)
        
        db.commit()
        db.refresh(persona)
        return persona
    
    @staticmethod
    def get_persona(db: Session, user_id: int, persona_type: str) -> UserPersona:
        """Get user's persona"""
        return db.query(UserPersona).filter(
            UserPersona.user_id == user_id,
            UserPersona.persona_type == persona_type
        ).first()
    
    @staticmethod
    def get_all_personas(db: Session, user_id: int) -> list:
        """Get all personas for user"""
        return db.query(UserPersona).filter(UserPersona.user_id == user_id).all()
