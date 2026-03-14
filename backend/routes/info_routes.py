import logging
import os
from logging.handlers import RotatingFileHandler
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List

from apis.city_coordinates_api import get_city_coordinates
from apis.nearby_hospitals_api import get_nearby_hospitals
from apis.gemini_api import gemini

# Ensure logs directory exists
os.makedirs("logs", exist_ok=True)

# Logging setup
handler = RotatingFileHandler("logs/app.log", maxBytes=1_000_000, backupCount=5)
handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(message)s"))
logger = logging.getLogger("info_logger")
logger.setLevel(logging.INFO)
logger.addHandler(handler)

router = APIRouter()


# --------- SCHEMA ---------
class DiseaseRequest(BaseModel):
    disease: str
    severity: str
    location: str


# --------- ROUTE ---------
@router.post("/get_disease_info")
async def get_disease_info(data: DiseaseRequest):
    try:
        if data.severity == "Out of Class":
            logger.info(f"Out of Class severity: {data.disease}")
            return {"out_of_class": True}

        logger.info(f"Processing disease={data.disease}, location={data.location}")

        query = (
            f"Provide detailed information about the skin disease name present in the title "
            f"{data.disease} ignoring the title itself. Include:\n"
            "- External and internal symptoms (in bullet points)\n"
            "- Steps to take care of it\n"
        )

        try:
            ai_response = gemini(query)
        except Exception:
            logger.exception("Gemini API failed")
            raise HTTPException(status_code=500, detail="Failed to fetch disease info")

        try:
            coords = get_city_coordinates(data.location)
            hospitals = get_nearby_hospitals(coords)
        except Exception:
            logger.exception("Nearby hospital fetch failed")
            hospitals = []

        hospital_infos = [
            {
                "name": h.get("tags", {}).get("name", f"Hospital {i + 1}"),
                "location": data.location,
                "maps_url": f"https://www.google.com/maps/search/?q={h['lat']},{h['lon']}",
            }
            for i, h in enumerate(hospitals)
        ]

        return {
            "disease": data.disease,
            "severity": data.severity,
            "location": data.location,
            "symptoms_care": ai_response,
            "hospitals": hospital_infos,
        }

    except Exception:
        logger.exception("Unhandled exception")
        raise HTTPException(status_code=500, detail="Internal server error")
