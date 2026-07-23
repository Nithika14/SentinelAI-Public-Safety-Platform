from fastapi import APIRouter

router = APIRouter(
    prefix="/api/map",
    tags=["Crime Map"]
)

@router.get("/")
def get_crime_map():
    return [
        {
            "id": 1,
            "title": "Digital Arrest Scam",
            "city": "Chennai",
            "lat": 13.0827,
            "lng": 80.2707,
            "level": "High",
            "description": "Fake CBI officers demanding money."
        },
        {
            "id": 2,
            "title": "UPI Payment Fraud",
            "city": "Bengaluru",
            "lat": 12.9716,
            "lng": 77.5946,
            "level": "Medium",
            "description": "Fraud through QR code payment requests."
        },
        {
            "id": 3,
            "title": "ATM Card Skimming",
            "city": "Mumbai",
            "lat": 19.0760,
            "lng": 72.8777,
            "level": "High",
            "description": "Card cloning at ATM machines."
        },
        {
            "id": 4,
            "title": "Lottery Scam",
            "city": "Delhi",
            "lat": 28.6139,
            "lng": 77.2090,
            "level": "Low",
            "description": "Fake lottery prize messages."
        },
        {
            "id": 5,
            "title": "Investment Scam",
            "city": "Hyderabad",
            "lat": 17.3850,
            "lng": 78.4867,
            "level": "Medium",
            "description": "Crypto investment fraud."
        },
        {
            "id": 6,
            "title": "Job Scam",
            "city": "Pune",
            "lat": 18.5204,
            "lng": 73.8567,
            "level": "Medium",
            "description": "Fake IT job offers."
        },
        {
            "id": 7,
            "title": "Courier Scam",
            "city": "Ahmedabad",
            "lat": 23.0225,
            "lng": 72.5714,
            "level": "Low",
            "description": "Fake courier delivery charges."
        },
        {
            "id": 8,
            "title": "SIM Swap Fraud",
            "city": "Kolkata",
            "lat": 22.5726,
            "lng": 88.3639,
            "level": "High",
            "description": "Bank OTP stolen through SIM swap."
        },
        {
            "id": 9,
            "title": "Fake Loan App",
            "city": "Jaipur",
            "lat": 26.9124,
            "lng": 75.7873,
            "level": "Medium",
            "description": "Illegal instant loan applications."
        },
        {
            "id": 10,
            "title": "Phishing Attack",
            "city": "Lucknow",
            "lat": 26.8467,
            "lng": 80.9462,
            "level": "High",
            "description": "Bank phishing websites."
        }
    ]