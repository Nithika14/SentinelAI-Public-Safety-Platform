from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse

from models.report_model import Complaint

from services.report_service import (
    submit_report,
    get_report,
    generate_pdf,
)

router = APIRouter(
    prefix="/api/report",
    tags=["Reports"]
)


@router.post("/submit")
def submit(report: Complaint):

    data = submit_report(report)

    return {
        "success": True,
        "message": "Complaint Submitted Successfully",
        "complaint_id": data["complaint_id"],
        "status": data["status"],
    }


@router.get("/track/{complaint_id}")
def track(complaint_id: str):

    report = get_report(complaint_id)

    if report is None:

        raise HTTPException(
            status_code=404,
            detail="Complaint not found"
        )

    return report


@router.get("/pdf/{complaint_id}")
def download_pdf(complaint_id: str):

    report = get_report(complaint_id)

    if report is None:

        raise HTTPException(
            status_code=404,
            detail="Complaint not found"
        )

    pdf = generate_pdf(report)

    return FileResponse(

        path=pdf,

        media_type="application/pdf",

        filename=report["complaint_id"] + ".pdf"

    )