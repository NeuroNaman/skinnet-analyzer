import logging
import numpy as np
import cv2
from PIL import Image
from fastapi import FastAPI, File, UploadFile, HTTPException, Request
from fastapi.responses import JSONResponse
from datetime import datetime
import pytz
from contextlib import asynccontextmanager

from classify import ensemble_classify

# --------------------------------------------------
# Logging
# --------------------------------------------------
logging.basicConfig(level=logging.INFO)

user_logger = logging.getLogger("ml_user_requests")
cron_logger = logging.getLogger("ml_cron_heartbeats")
startup_logger = logging.getLogger("ml_startup_events")

# --------------------------------------------------
# FastAPI app
# --------------------------------------------------
app = FastAPI()

local_timezone = pytz.timezone("Asia/Kolkata")
DEPLOYED_AT = datetime.now(local_timezone).strftime("%d-%m-%Y %I:%M %p")

# --------------------------------------------------
# Health check
# --------------------------------------------------
@app.get("/")
async def health(request: Request):
    current_time = datetime.now(local_timezone).strftime("%d-%m-%Y %I:%M %p")
    heartbeat = request.headers.get("X-Heartbeat", "false").lower() == "true"

    if heartbeat:
        cron_logger.info(f"Cronjob heartbeat ping at {current_time}")
    else:
        user_logger.info(f"Health check at {current_time}")

    return {
        "status": "ok",
        "deployed_at": DEPLOYED_AT,
        "checked_at": current_time
    }

# --------------------------------------------------
# Prediction endpoint
# --------------------------------------------------
@app.post("/")
async def predict(file: UploadFile = File(...)):
    try:
        if file.content_type not in ("image/jpeg", "image/png"):
            raise HTTPException(
                status_code=400,
                detail="Invalid file type. Upload JPEG or PNG."
            )

        image_bytes = await file.read()

        np_img = np.frombuffer(image_bytes, np.uint8)
        cv_img = cv2.imdecode(np_img, cv2.IMREAD_COLOR)

        if cv_img is None:
            raise HTTPException(status_code=400, detail="Invalid image file")

        img = Image.fromarray(cv2.cvtColor(cv_img, cv2.COLOR_BGR2RGB))

        predictions = ensemble_classify(img)

        return JSONResponse(content={"predictions": predictions})

    except HTTPException:
        raise
    except Exception as e:
        user_logger.exception("Prediction failed")
        raise HTTPException(status_code=500, detail=str(e))

# --------------------------------------------------
# Lifespan (startup log)
# --------------------------------------------------
@asynccontextmanager
async def lifespan(app: FastAPI):
    startup_logger.info(f"ML API started at {DEPLOYED_AT}")
    yield

app.lifespan = lifespan

# --------------------------------------------------
# Run locally
# --------------------------------------------------
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app:app",
        host="0.0.0.0",
        port=7860,
        reload=False
    )
