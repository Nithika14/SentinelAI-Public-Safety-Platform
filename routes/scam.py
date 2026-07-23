from fastapi import APIRouter
from pydantic import BaseModel
from services.gemini_service import analyze_scam

router = APIRouter(
    prefix="/api/scam",
    tags=["Scam Detection"]
)

class ScamRequest(BaseModel):
    text: str

@router.post("/analyze")
def analyze(request: ScamRequest):

    result = analyze_scam(request.text)

    return {
        "analysis": result
    }