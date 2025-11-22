from fastapi import APIRouter, Depends
from pydantic import BaseModel
from app.models.user import User as UserModel
from app.utils.security import get_current_user
from app.services.llm_service import chat_with_llm

router = APIRouter()

class ChatRequest(BaseModel):
    message: str

class ChatResponse(BaseModel):
    reply: str

@router.post("/", response_model=ChatResponse)
async def chat(request: ChatRequest, current_user: UserModel = Depends(get_current_user)):
    # In a real app, we would fetch context (tasks, etc.) here
    reply = await chat_with_llm(request.message, context=f"User: {current_user.full_name}")
    return {"reply": reply}
