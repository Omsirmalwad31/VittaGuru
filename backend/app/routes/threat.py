from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas import ThreatDetectionRequest, ThreatDetectionResponse, ThreatLogResponse
from app.services.db_service import ThreatService
from app.services.llm import GeminiService, is_gemini_available
from app.config import settings
import re
import logging

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/api/threat", tags=["threat"])

# Threat detection patterns
THREAT_PATTERNS = {
    "phishing": [
        r"click here|verify account|confirm password|urgent action required|unusual activity",
        r"click link|update payment|verify identity|verify banking",
    ],
    "malware": [
        r"download file|install software|run program|execute file",
        r"suspicious attachment|unknown source",
    ],
    "social_engineering": [
        r"pretend|impersonat|pose as|acting as",
        r"confirm you are|are you really",
    ],
    "fraud": [
        r"money transfer|wire funds|bank details|credit card",
        r"payment confirmation|transaction",
    ],
}

@router.post("/detect", response_model=ThreatDetectionResponse)
async def detect_threat(request: ThreatDetectionRequest, db: Session = Depends(get_db)):
    """
    Detect security threats in user content
    Migrated from Node.js backend
    """
    try:
        threat_detected = False
        threat_type = None
        threat_level = "low"
        description = None
        recommendations = None
        
        content = request.content.lower()
        
        # Pattern-based detection
        for ttype, patterns in THREAT_PATTERNS.items():
            for pattern in patterns:
                if re.search(pattern, content, re.IGNORECASE):
                    threat_detected = True
                    threat_type = ttype
                    threat_level = "high"
                    break
            if threat_detected:
                break
        
        # LLM-based detection (if available)
        if is_gemini_available() and not settings.DEMO_MODE:
            try:
                llm = GeminiService(settings.GEMINI_API_KEY)
                prompt = f"""Analyze this text for security threats: "{request.content}"
                
Respond with JSON:
{{"threat_detected": boolean, "threat_type": "phishing|malware|social_engineering|fraud|none", "threat_level": "low|medium|high", "description": "brief description"}}"""
                
                response = await llm.generate_response(prompt)
                # Parse response and update findings
                # Implementation depends on API response format
            except Exception as e:
                logger.warning(f"LLM threat detection failed: {e}")
        
        # Generate recommendations based on threat type
        if threat_detected:
            recommendations = get_recommendations(threat_type)
            if request.user_id:
                ThreatService.log_threat(
                    db=db,
                    user_id=request.user_id,
                    threat_type=threat_type,
                    threat_level=threat_level,
                    description=description or f"Detected {threat_type}",
                    recommendations=recommendations
                )
            description = f"Potential {threat_type} threat detected"
        
        return ThreatDetectionResponse(
            threat_detected=threat_detected,
            threat_type=threat_type,
            threat_level=threat_level,
            description=description,
            recommendations=recommendations
        )
    
    except Exception as e:
        logger.error(f"Threat detection error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/history/{user_id}", response_model=list[ThreatLogResponse])
async def get_threat_history(user_id: int, limit: int = 100, db: Session = Depends(get_db)):
    """Get threat detection history for user"""
    try:
        threats = ThreatService.get_user_threats(db, user_id, limit)
        return threats
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/type/{threat_type}")
async def get_threats_by_type(threat_type: str, limit: int = 50, db: Session = Depends(get_db)):
    """Get threats by type"""
    try:
        threats = ThreatService.get_threats_by_type(db, threat_type, limit)
        return {"threat_type": threat_type, "threats": threats, "count": len(threats)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/stats")
async def get_threat_stats(db: Session = Depends(get_db)):
    """Get threat statistics"""
    try:
        from sqlalchemy import func
        from app.models import ThreatLog
        
        stats = db.query(
            ThreatLog.threat_type,
            ThreatLog.threat_level,
            func.count(ThreatLog.id).label("count")
        ).group_by(ThreatLog.threat_type, ThreatLog.threat_level).all()
        
        return {
            "threat_stats": [
                {
                    "threat_type": s[0],
                    "threat_level": s[1],
                    "count": s[2]
                } for s in stats
            ]
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

def get_recommendations(threat_type: str) -> str:
    """Get recommendations based on threat type"""
    recommendations = {
        "phishing": (
            "1. Do not click on links from unknown sources\n"
            "2. Never share personal or financial information\n"
            "3. Verify the sender's identity through official channels\n"
            "4. Use email filters to identify phishing attempts"
        ),
        "malware": (
            "1. Do not download files from untrusted sources\n"
            "2. Keep antivirus software updated\n"
            "3. Enable system firewalls\n"
            "4. Scan downloaded files before execution"
        ),
        "social_engineering": (
            "1. Verify unusual requests independently\n"
            "2. Never share passwords or authentication codes\n"
            "3. Be suspicious of urgent requests\n"
            "4. Educate yourself on social engineering tactics"
        ),
        "fraud": (
            "1. Monitor your financial accounts regularly\n"
            "2. Never share banking credentials\n"
            "3. Use secure payment methods\n"
            "4. Report suspicious transactions immediately"
        ),
    }
    return recommendations.get(threat_type, "Follow best security practices")
