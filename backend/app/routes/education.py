from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas import EducationProgressUpdate, EducationProgressResponse, LessonDataRequest, LessonDataResponse
from app.services.db_service import EducationService
import logging

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/api/education", tags=["education"])

# Lesson data (would typically come from database or content API)
LESSONS_DATA = {
    "financial-literacy": {
        "intro": {
            "id": "intro",
            "title": "Introduction to Financial Literacy",
            "content": "Learn the basics of personal finance...",
            "duration": 15,
            "difficulty": "beginner",
        },
        "budgeting": {
            "id": "budgeting",
            "title": "Budgeting Fundamentals",
            "content": "Create and maintain a personal budget...",
            "duration": 20,
            "difficulty": "beginner",
        },
        "investing": {
            "id": "investing",
            "title": "Introduction to Investing",
            "content": "Learn investment basics and strategies...",
            "duration": 30,
            "difficulty": "intermediate",
        },
    },
    "security": {
        "passwords": {
            "id": "passwords",
            "title": "Password Security",
            "content": "Create and manage strong passwords...",
            "duration": 10,
            "difficulty": "beginner",
        },
        "phishing": {
            "id": "phishing",
            "title": "Phishing Awareness",
            "content": "Recognize and avoid phishing attacks...",
            "duration": 15,
            "difficulty": "beginner",
        },
    },
}

@router.post("/progress/{user_id}")
async def update_progress(
    user_id: int,
    course_id: str,
    lesson_id: str,
    update: EducationProgressUpdate,
    db: Session = Depends(get_db)
):
    """
    Update education progress
    Migrated from Node.js backend
    """
    try:
        progress = EducationService.update_progress(
            db=db,
            user_id=user_id,
            course_id=course_id,
            lesson_id=lesson_id,
            progress=update.progress,
            completed=update.completed or False
        )
        return {"success": True, "progress_id": progress.id}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/progress/{user_id}/{course_id}", response_model=list[EducationProgressResponse])
async def get_course_progress(user_id: int, course_id: str, db: Session = Depends(get_db)):
    """Get user's progress in a specific course"""
    try:
        progress = EducationService.get_course_progress(db, user_id, course_id)
        return progress
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/completed/{user_id}", response_model=list[EducationProgressResponse])
async def get_completed_lessons(user_id: int, db: Session = Depends(get_db)):
    """Get all completed lessons for user"""
    try:
        completed = EducationService.get_completed_lessons(db, user_id)
        return completed
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/lesson/{course_id}/{lesson_id}", response_model=LessonDataResponse)
async def get_lesson(course_id: str, lesson_id: str):
    """Get lesson content"""
    try:
        course_lessons = LESSONS_DATA.get(course_id, {})
        lesson = course_lessons.get(lesson_id)
        
        if not lesson:
            raise HTTPException(status_code=404, detail="Lesson not found")
        
        return LessonDataResponse(**lesson)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/courses")
async def list_courses():
    """List available courses"""
    courses = []
    for course_id, lessons in LESSONS_DATA.items():
        courses.append({
            "id": course_id,
            "title": course_id.replace("-", " ").title(),
            "lessons": len(lessons),
            "lessons_list": [
                {
                    "id": lesson_id,
                    "title": lesson_data["title"],
                    "duration": lesson_data["duration"],
                    "difficulty": lesson_data["difficulty"],
                }
                for lesson_id, lesson_data in lessons.items()
            ]
        })
    return {"courses": courses}

@router.get("/stats/{user_id}")
async def get_education_stats(user_id: int, db: Session = Depends(get_db)):
    """Get education statistics for user"""
    try:
        from sqlalchemy import func
        from app.models import EducationProgress
        
        total_lessons = db.query(func.count(EducationProgress.id)).filter(
            EducationProgress.user_id == user_id
        ).scalar()
        
        completed = db.query(func.count(EducationProgress.id)).filter(
            EducationProgress.user_id == user_id,
            EducationProgress.completed == True
        ).scalar()
        
        avg_progress = db.query(func.avg(EducationProgress.progress)).filter(
            EducationProgress.user_id == user_id
        ).scalar() or 0
        
        return {
            "total_lessons_started": total_lessons,
            "lessons_completed": completed,
            "completion_rate": (completed / total_lessons * 100) if total_lessons > 0 else 0,
            "average_progress": round(avg_progress, 2)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
