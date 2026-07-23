from fastapi import APIRouter

router = APIRouter(
    prefix="/api/dashboard",
    tags=["Dashboard"]
)

@router.get("/")
def get_dashboard():

    return {
        "scamAlerts": 1245,
        "counterfeitNotes": 302,
        "fraudNetworks": 68,
        "citizenReports": 7842,
        "systemHealth": "Healthy",
        "threatLevel": "Medium"
    }