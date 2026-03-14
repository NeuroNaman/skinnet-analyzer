from dotenv import load_dotenv
from pathlib import Path

env_path = Path(__file__).resolve().parent / ".env"
load_dotenv(dotenv_path=env_path)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os

from routes.status_routes import router as status_router
from routes.diagnosis_routes import router as diagnosis_router
from routes.info_routes import router as info_router
from routes.status_routes import lifespan

# Create logs directory if it doesn't exist
os.makedirs("logs", exist_ok=True)

# Create FastAPI instance with lifespan event handler
app = FastAPI(lifespan=lifespan)

# CORS setup - ONLY your local frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers
from routes.chat_routes import router as chat_router

app.include_router(chat_router, prefix="/api")

app.include_router(status_router, prefix="/api")
app.include_router(diagnosis_router, prefix="/api")
app.include_router(info_router, prefix="/api")

# Run locally
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )
