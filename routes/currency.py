from fastapi import APIRouter, UploadFile, File
from services.currency_service import analyze_currency

router = APIRouter(
    prefix="/api/currency",
    tags=["Currency Detection"]
)


@router.post("/analyze")
async def currency_detection(file: UploadFile = File(...)):

    result = await analyze_currency(file)

    return {
        "analysis": result
    }