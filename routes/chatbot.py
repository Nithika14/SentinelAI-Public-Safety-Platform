from fastapi import APIRouter
from pydantic import BaseModel

from services.chatbot_service import ask_bot

router = APIRouter(
    prefix="/api/chatbot",
    tags=["Chatbot"]
)

class ChatRequest(BaseModel):
    message: str


@router.post("/")
def chat(req: ChatRequest):

    answer = ask_bot(req.message)

    return {
        "reply": answer
    }