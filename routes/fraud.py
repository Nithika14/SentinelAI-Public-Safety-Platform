from unittest import result

from fastapi import APIRouter
from pydantic import BaseModel

from services.fraud_service import analyze_fraud

router = APIRouter(
    prefix="/api/fraud",
    tags=["Fraud"]
)


class FraudRequest(BaseModel):
    text: str


@router.post("/")
def fraud(req: FraudRequest):
    result = analyze_fraud(req.text)
    return result