import os
import logging
from typing import Optional

logger = logging.getLogger(__name__)

class GeminiService:
    """Google Gemini LLM Service"""
    
    def __init__(self, api_key: Optional[str] = None):
        self.api_key = api_key or os.getenv("GEMINI_API_KEY", "").strip()
        self.available = bool(self.api_key)
    
    async def generate_response(self, prompt: str) -> str:
        """Generate response using Gemini"""
        if not self.available:
            return "Demo response: " + prompt[:50]
        
        try:
            import google.generativeai as genai
            genai.configure(api_key=self.api_key)
            model = genai.GenerativeModel('gemini-pro')
            response = model.generate_content(prompt)
            return response.text
        except Exception as e:
            logger.error(f"Gemini API error: {e}")
            raise

class GroqService:
    """Groq LLM Service"""
    
    def __init__(self, api_key: Optional[str] = None):
        self.api_key = api_key or os.getenv("GROQ_API_KEY", "").strip()
        self.available = bool(self.api_key)
    
    async def generate_response(self, prompt: str) -> str:
        """Generate response using Groq"""
        if not self.available:
            return "Demo response: " + prompt[:50]
        
        try:
            from groq import Groq
            client = Groq(api_key=self.api_key)
            response = client.chat.completions.create(
                messages=[{"role": "user", "content": prompt}],
                model="mixtral-8x7b-32768",
            )
            return response.choices[0].message.content
        except Exception as e:
            logger.error(f"Groq API error: {e}")
            raise

class SarvamService:
    """Sarvam AI TTS Service for Indian Languages"""
    
    def __init__(self, api_key: Optional[str] = None):
        self.api_key = api_key or os.getenv("SARVAM_API_KEY", "").strip()
        self.available = bool(self.api_key)
    
    async def text_to_speech(self, text: str, language: str = "hi") -> bytes:
        """Convert text to speech"""
        if not self.available:
            return b"Demo TTS audio"
        
        try:
            import requests
            headers = {"API-Subscription-Key": self.api_key}
            payload = {
                "inputs": [{"source": {"text": text}}],
                "targetLanguageCode": language,
                "speaker": "meera",
                "pitch": 1.0,
                "pace": 1.0,
            }
            response = requests.post(
                "https://api.sarvam.ai/text-to-speech",
                json=payload,
                headers=headers,
                timeout=30,
            )
            response.raise_for_status()
            return response.content
        except Exception as e:
            logger.error(f"Sarvam TTS error: {e}")
            raise

def is_gemini_available() -> bool:
    """Check if Gemini API is available"""
    return bool(os.getenv("GEMINI_API_KEY", "").strip())

def is_groq_available() -> bool:
    """Check if Groq API is available"""
    return bool(os.getenv("GROQ_API_KEY", "").strip())
