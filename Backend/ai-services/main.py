from pathlib import Path
import csv
import re
from collections import defaultdict
from typing import Literal

import joblib
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

from train import MODEL_PATH, train_model

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
SKILLS_DATASET = DATA_DIR / "job_skills_importance_dataset_1200.csv"
SKILL_ALIASES = {
    "javascript": ["javascript", "js", "node.js", "nodejs"],
    "typescript": ["typescript", "ts"],
    "react": ["react", "react.js", "reactjs"],
    "mongodb": ["mongodb", "mongo"],
    "docker": ["docker", "containerization", "containers"],
    "python": ["python", "python3"],
}

app = FastAPI(
    title="Interview AI ML Service",
    version="1.0.0",
    description="Match-score prediction and dataset-driven skill-gap detection.",
)


class PredictionRequest(BaseModel):
    resume_text: str = Field(min_length=1)
    job_description: str = Field(min_length=1)


class SkillGap(BaseModel):
    skill: str
    importance: Literal["high", "medium", "low"]
    reason: str


class PredictionResponse(BaseModel):
    match_score: float = Field(ge=0, le=100)
    skill_gaps: list[SkillGap]
    matched_skills: list[str]
    detected_job_title: str | None


def load_skill_profiles():
    profiles = defaultdict(lambda: {"job_title": "", "skills": []})
    with SKILLS_DATASET.open(newline="", encoding="utf-8-sig") as file:
        rows = list(csv.DictReader(file))

    required_columns = {"job_id", "job_title", "skill", "importance"}
    if not rows or not required_columns.issubset(rows[0]):
        raise ValueError("Skill dataset must contain job_id, job_title, skill, and importance")

    for row in rows:
        importance = row["importance"].strip().lower()
        if importance not in {"high", "medium", "low"}:
            raise ValueError(f"Invalid importance value: {importance}")
        profiles[row["job_id"]]["job_title"] = row["job_title"].strip()
        profiles[row["job_id"]]["skills"].append(
            {"skill": row["skill"].strip(), "importance": importance}
        )
    return dict(profiles)


SKILL_PROFILES = load_skill_profiles()


def normalize(value: str) -> str:
    return re.sub(r"[^a-z0-9+#.]", " ", value.lower())


def contains_skill(text: str, skill: str) -> bool:
    normalized_text = normalize(text)
    normalized_skill = normalize(skill).strip()
    aliases = SKILL_ALIASES.get(normalized_skill, [normalized_skill])
    return any(
        alias and re.search(
            rf"(?<![a-z0-9]){re.escape(normalize(alias).strip())}(?![a-z0-9])",
            normalized_text,
        )
        for alias in aliases
    )


def select_job_profile(job_description: str):
    title_tokens = set(normalize(job_description).split())
    ranked = []
    for profile in SKILL_PROFILES.values():
        job_tokens = set(normalize(profile["job_title"]).split())
        title_overlap = len(title_tokens & job_tokens)
        skill_overlap = sum(contains_skill(job_description, item["skill"]) for item in profile["skills"])
        ranked.append((title_overlap * 3 + skill_overlap, profile))
    return max(ranked, key=lambda item: item[0])[1]


def get_model():
    if not MODEL_PATH.exists():
        return train_model()
    return joblib.load(MODEL_PATH)


def calculate_skill_coverage(profile, resume_text):
    importance_weights = {"high": 3, "medium": 2, "low": 1}
    total_weight = sum(importance_weights[item["importance"]] for item in profile["skills"])
    matched_weight = sum(
        importance_weights[item["importance"]]
        for item in profile["skills"]
        if contains_skill(resume_text, item["skill"])
    )
    return matched_weight / total_weight if total_weight else 0.0


model = get_model()


@app.get("/health")
def health():
    return {"status": "ok", "model": MODEL_PATH.name, "skill_profiles": len(SKILL_PROFILES)}


@app.post("/predict", response_model=PredictionResponse)
def predict(request: PredictionRequest):
    try:
        combined_text = f"{request.resume_text} [JOB] {request.job_description}"
        predicted_score = float(model.predict([combined_text])[0])
        model_score = max(0.0, min(1.0, predicted_score))
    except Exception as error:
        raise HTTPException(status_code=500, detail=f"Unable to predict match score: {error}") from error

    profile = select_job_profile(request.job_description)
    all_skills = profile["skills"]
    matched_skills = [
        item["skill"] for item in all_skills if contains_skill(request.resume_text, item["skill"])
    ]
    skill_coverage = calculate_skill_coverage(profile, request.resume_text)
    match_score = round((skill_coverage * 0.7 + model_score * 0.3) * 100, 2)
    skill_gaps = [
        SkillGap(
            skill=item["skill"],
            importance=item["importance"],
            reason="Required by the selected job profile but not detected in the resume text.",
        )
        for item in all_skills
        if item["skill"] not in matched_skills
    ]

    return PredictionResponse(
        match_score=match_score,
        skill_gaps=skill_gaps,
        matched_skills=matched_skills,
        detected_job_title=profile["job_title"],
    )
