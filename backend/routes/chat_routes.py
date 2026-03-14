from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from apis.chatbot_api import ask_ai

router = APIRouter()

class ChatRequest(BaseModel):
    question: str
    disease: str | None = None
    severity: str | None = None
    report: str | None = None

@router.post("/chat")
async def chat(data: ChatRequest):
    try:
        answer = ask_ai(
            question=data.question,
            disease=data.disease,
            severity=data.severity,
            report=data.report,
        )
        return {"answer": answer}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
