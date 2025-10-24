"""
FastAPI Backend for Resume Skill Matching + Mock Interview
NLP-powered skill extraction, matching, and mock interview service
"""

from fastapi import FastAPI, File, Form, UploadFile, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import HTMLResponse, RedirectResponse
from pydantic import BaseModel
from typing import List, Dict, Optional
import uvicorn
import logging
import traceback
import uuid
import time
from services.resume_parser import ResumeParser
from services.job_parser import JobDescriptionParser
from services.skill_matcher import SkillMatcher
from services.recommender import SkillRecommender

# ---------------------- Logging setup ----------------------
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s"
)
logger = logging.getLogger(__name__)

# ---------------------- FastAPI app ----------------------
app = FastAPI(
    title="Resume Skill Matcher API",
    description="NLP-powered resume, job skill-matching, and mock interview service",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],         # adjust for production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------- Session storage for QR code uploads ----------------------
session_storage = {}

def cleanup_old_sessions():
    """Remove sessions older than 30 minutes"""
    current_time = time.time()
    expired_sessions = [
        session_id for session_id, data in session_storage.items()
        if current_time - data.get('created_at', 0) > 1800  # 30 minutes
    ]
    for session_id in expired_sessions:
        del session_storage[session_id]

# ---------------------- Service instances ----------------------
try:
    logger.info("Initializing services …")
    resume_parser = ResumeParser()
    job_parser = JobDescriptionParser()
    skill_matcher = SkillMatcher()
    skill_recommender = SkillRecommender()
    logger.info("All services initialized ✅")
except Exception as e:
    logger.error("Service initialization failed: %s", e, exc_info=True)
    raise

# ---------------------- Pydantic models ----------------------
class JobDescriptionRequest(BaseModel):
    text: str

class SkillMatchRequest(BaseModel):
    resume_skills: List[str]
    job_skills: List[str]

class SkillMatchResponse(BaseModel):
    overall_match: float
    matched_skills: List[str]
    missing_skills: List[str]
    partial_matches: List[str]
    recommendations: List[Dict]

# ---------------------- Existing Resume & Job Routes ----------------------

@app.get("/")
async def root():
    return {"message": "Resume Skill Matcher API", "status": "running"}

@app.post("/parse_resume")
async def parse_resume(file: UploadFile = File(...)):
    try:
        if not file.filename.endswith((".pdf", ".docx", ".doc")):
            raise HTTPException(status_code=400, detail="Only PDF / DOCX files are supported")
        content = await file.read()
        if not content:
            raise HTTPException(status_code=400, detail="Empty resume file uploaded")
        result = resume_parser.parse(content, file.filename)
        return {
            "filename": file.filename,
            "text": result["text"],
            "skills": result["skills"],
            "metadata": result["metadata"],
        }
    except HTTPException:
        raise
    except Exception as e:
        logger.error("Error parsing resume", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Error parsing resume: {e}")

@app.post("/parse_job_description")
async def parse_job_description(request: JobDescriptionRequest):
    try:
        if not request.text.strip():
            raise HTTPException(status_code=400, detail="Job description text is required")
        result = job_parser.extract_skills(request.text)
        return {
            "text": request.text,
            "skills": result["skills"],
            "requirements": result["requirements"],
            "metadata": result["metadata"],
        }
    except HTTPException:
        raise
    except Exception as e:
        logger.error("Error parsing job description", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Error parsing job description: {e}")

@app.post("/match_skills", response_model=SkillMatchResponse)
async def match_skills(request: SkillMatchRequest):
    try:
        if not request.resume_skills or not request.job_skills:
            raise HTTPException(status_code=400, detail="Both resume skills and job skills are required")
        result = skill_matcher.match(request.resume_skills, request.job_skills)
        recommendations = skill_recommender.get_recommendations(result["missing_skills"])
        return SkillMatchResponse(
            overall_match=result["overall_match"],
            matched_skills=result["matched_skills"],
            missing_skills=result["missing_skills"],
            partial_matches=result["partial_matches"],
            recommendations=recommendations,
        )
    except HTTPException:
        raise
    except Exception as e:
        logger.error("Error matching skills", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Error matching skills: {e}")

# ---------------------- MAIN ENDPOINT (Complete Analysis) ----------------------
@app.post("/analyze")
async def analyze_resume_job(
    resume_file: UploadFile = File(...),
    job_description: str = Form(...)
):
    try:
        if not resume_file:
            raise HTTPException(status_code=400, detail="Resume file is required")
        resume_content = await resume_file.read()
        if not resume_content:
            raise HTTPException(status_code=400, detail="Uploaded resume file is empty")
        if not job_description.strip():
            raise HTTPException(status_code=400, detail="Job description text is required")

        resume_result = resume_parser.parse(resume_content, resume_file.filename)
        job_result = job_parser.extract_skills(job_description)
        match_result = skill_matcher.match(resume_result["skills"], job_result["skills"])
        recommendations = skill_recommender.get_recommendations(match_result["missing_skills"])

        return {
            "resume": {
                "filename": resume_file.filename,
                "skills": resume_result["skills"],
            },
            "job": {
                "skills": job_result["skills"],
                "requirements": job_result["requirements"],
            },
            "analysis": {
                "overall_match": match_result["overall_match"],
                "matched_skills": match_result["matched_skills"],
                "missing_skills": match_result["missing_skills"],
                "partial_matches": match_result["partial_matches"],
                "recommendations": recommendations,
            },
        }
    except HTTPException:
        raise
    except Exception as e:
        logger.error("Error in complete analysis", exc_info=True)
        raise HTTPException(status_code=500, detail=f"Analysis error: {e}")

# ---------------------- (Other QR code & session endpoints Omitted for Brevity) ----------------------

# ---------------------- MOCK INTERVIEW ENDPOINTS (NEW) ----------------------

class StartMockRequest(BaseModel):
    company_type: str  # product, service, startup

class AnswerRequest(BaseModel):
    session_id: str
    round_number: int
    answer: str

mock_sessions = {}

questions_dict = {
    "product": [
        {"round": 1, "type": "coding", "question": "Write a function to reverse a linked list."},
        {"round": 2, "type": "technical", "question": "Explain system design for a URL shortener."},
        {"round": 3, "type": "hr", "question": "Why do you want to join our company?"}
    ],
    "service": [
        {"round": 1, "type": "aptitude", "question": "Solve: 24 + 17 * 3 = ?"},
        {"round": 2, "type": "coding", "question": "Write code to check if a string is a palindrome."},
        {"round": 3, "type": "hr", "question": "Tell me about yourself."}
    ],
    "startup": [
        {"round": 1, "type": "resume", "question": "Walk me through a challenging project from your resume."},
        {"round": 2, "type": "case", "question": "How would you rapidly prototype a new product idea?"},
        {"round": 3, "type": "culture", "question": "How do you work in dynamic environments?"}
    ]
}

@app.post("/mock/start")
async def start_mock(req: StartMockRequest):
    session_id = f"session_{len(mock_sessions)}"
    rounds = questions_dict[req.company_type.lower()]
    mock_sessions[session_id] = {
        "company_type": req.company_type,
        "round": 0,
        "answers": []
    }
    return {"session_id": session_id, "question": rounds[0]}

@app.post("/mock/answer")
async def mock_answer(req: AnswerRequest):
    sess = mock_sessions[req.session_id]
    sess["answers"].append(req.answer)
    sess["round"] += 1
    rounds = questions_dict[sess["company_type"].lower()]
    if sess["round"] < len(rounds):
        return {"question": rounds[sess["round"]]}
    return {"end": True}

@app.get("/mock/feedback")
async def mock_feedback(session_id: str):
    # Placeholder feedback (replace with AI model call if available)
    sess = mock_sessions.get(session_id, {})
    return {
        "strengths": "Good technical depth.",
        "weaknesses": "Could improve on communication.",
        "score": 7
    }

# ---------------------- Run server ----------------------
if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)