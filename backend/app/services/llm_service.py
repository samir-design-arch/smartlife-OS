import httpx
import json
import os
from typing import List, Dict, Any

OLLAMA_URL = os.getenv("OLLAMA_URL", "http://localhost:11434/api/generate")
MODEL = os.getenv("LLM_MODEL", "llama3") # Default to llama3 or mistral

async def query_llm(prompt: str, system_prompt: str = "") -> str:
    """
    Query the LLM (Ollama) with a prompt.
    """
    full_prompt = f"{system_prompt}\n\nUser: {prompt}\n\nAssistant:"
    
    try:
        async with httpx.AsyncClient(timeout=60.0) as client:
            response = await client.post(
                OLLAMA_URL,
                json={
                    "model": MODEL,
                    "prompt": full_prompt,
                    "stream": False
                }
            )
            response.raise_for_status()
            result = response.json()
            return result.get("response", "")
    except Exception as e:
        print(f"LLM Error: {e}")
        # Fallback mock response for development if LLM fails
        return "I am a mock AI. I cannot connect to the local LLM. Please ensure Ollama is running."

async def generate_plan_from_llm(user_profile: Dict, tasks: List[Dict], habits: List[Dict]) -> List[Dict]:
    """
    Generate a daily plan using the LLM.
    """
    system_prompt = """
    You are an advanced AI Daily Planner. 
    Your goal is to create a structured daily schedule based on the user's profile, tasks, and habits.
    
    Output MUST be a valid JSON array of objects with keys: "start" (HH:MM), "end" (HH:MM), "task" (string).
    Example:
    [
        { "start": "07:00", "end": "07:30", "task": "Morning Routine" },
        { "start": "09:00", "end": "10:00", "task": "Work on Project A" }
    ]
    
    Rules:
    1. Respect wake_time and sleep_time.
    2. Prioritize tasks based on category/importance (implied).
    3. Include habits.
    4. Do not output markdown, just the JSON string.
    """
    
    prompt = f"""
    User Profile: {json.dumps(user_profile)}
    Tasks: {json.dumps(tasks)}
    Habits: {json.dumps(habits)}
    
    Generate a plan for today.
    """
    
    response_text = await query_llm(prompt, system_prompt)
    
    # Clean up response to ensure valid JSON
    try:
        # Find first [ and last ]
        start_idx = response_text.find('[')
        end_idx = response_text.rfind(']') + 1
        if start_idx != -1 and end_idx != -1:
            json_str = response_text[start_idx:end_idx]
            return json.loads(json_str)
        else:
            return []
    except:
        return []

async def chat_with_llm(message: str, context: str = "") -> str:
    """
    Chat with the AI assistant.
    """
    system_prompt = "You are SmartLife AI, a helpful personal assistant. Keep answers concise and helpful."
    prompt = f"Context: {context}\n\nMessage: {message}"
    return await query_llm(prompt, system_prompt)
