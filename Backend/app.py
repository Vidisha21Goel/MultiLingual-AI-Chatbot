# backend/app.py
from fastapi import FastAPI
from pydantic import BaseModel

# FastAPI app
app = FastAPI()

# Define message format
class Message(BaseModel):
    user_text: str

# Rule-based responses (later you can add ML here)
def get_bot_response(user_text: str) -> str:
    text = user_text.lower()

    if "chest pain" in text or "not breathing" in text:
        return "⚠ This sounds like an emergency. Please call your local emergency number immediately."
    elif "fever" in text and "cough" in text:
        return "🌡 You mentioned fever + cough. Rest, hydrate, and see a doctor if it persists or worsens."
    elif "headache" in text:
        return "🤕 Headaches are often caused by stress or dehydration. Rest and drink water."
    else:
        return "I’m here to help with health topics. Could you tell me more about your symptoms?"

# API endpoint
@app.post("/message")
def chatbot(message: Message):
    reply = get_bot_response(message.user_text)
    return {"reply": reply}