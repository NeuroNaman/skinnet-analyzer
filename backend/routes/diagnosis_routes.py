from fastapi import APIRouter, File, UploadFile, HTTPException
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from typing import Dict
import requests

import os
from dotenv import load_dotenv
from pathlib import Path

env_path = Path(__file__).resolve().parent / ".env"
load_dotenv(dotenv_path=env_path)


from services.symptoms import confirm_disease_with_symptoms, process_user_responses
from services.out_of_class import detect_unknown_disease

router = APIRouter()



ML_API_URL = os.getenv("ML_API_URL")
if not ML_API_URL:
    raise RuntimeError("ML_API_URL not set in backend .env file")


@router.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    if not file or not file.filename:
        raise HTTPException(status_code=400, detail="No file uploaded")

    try:
        response = requests.post(
            ML_API_URL,
            files={"file": ("image.jpg", await file.read(), file.content_type)},
            timeout=15
        )
    except requests.exceptions.RequestException:
        raise HTTPException(status_code=500, detail="Failed to connect to ML service")

    if response.status_code != 200:
        raise HTTPException(status_code=500, detail="ML API failed")

    data = response.json()
    top_3_predictions = data.get("predictions")

    if not top_3_predictions:
        raise HTTPException(status_code=500, detail="Invalid response from ML service")

    if detect_unknown_disease(top_3_predictions):
        return {"message": "Unknown disease detected."}

    questions = confirm_disease_with_symptoms(top_3_predictions)
    return {"questions": questions}


class SymptomResponse(BaseModel):
    answers: Dict[str, str]  # symptom name -> '1' or '0'


@router.post("/confirm_symptoms")
async def confirm_symptoms(data: SymptomResponse):
    confirmed_disease, severity = process_user_responses(data.answers)

    return {
        "disease": confirmed_disease,
        "severity": severity,
        "message": f"Disease: {confirmed_disease}, Severity: {severity}"
    }
