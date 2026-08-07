from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

from app.db import connect_db, get_db

app = FastAPI(title="ScholarConnect ML Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def startup_event():
    connect_db()


@app.get("/")
def root():
    return {"message": "ScholarConnect ML Service is running"}


@app.get("/health")
def health_check():
    db = get_db()
    return {
        "status": "ok",
        "db_connected": db is not None,
    }


class StudentProfile(BaseModel):
    cgpa: float
    income: float
    category: str
    state: str
    course: str
    gender: Optional[str] = None
    skills: Optional[List[str]] = []


# Placeholder endpoint — wire up real model in models/recommendation_model.py
@app.post("/recommend")
def recommend_scholarships(profile: StudentProfile):
    return {
        "message": "Recommendation model not trained yet — this is a placeholder response",
        "input_received": profile.dict(),
        "recommendations": [],
    }


# Placeholder endpoint for eligibility prediction
@app.post("/predict-eligibility")
def predict_eligibility(profile: StudentProfile):
    return {
        "message": "Eligibility model not trained yet — this is a placeholder response",
        "eligibility": "unknown",
    }
