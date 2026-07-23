from pydantic import BaseModel


class Complaint(BaseModel):
    name: str
    email: str
    phone: str
    city: str
    incident: str
    description: str