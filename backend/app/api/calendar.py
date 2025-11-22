from fastapi import APIRouter, UploadFile, File, HTTPException
from typing import List
from app.services.calendar_service import parse_ics

router = APIRouter()

@router.post("/upload")
async def upload_calendar(file: UploadFile = File(...)):
    if not file.filename.endswith('.ics'):
        raise HTTPException(status_code=400, detail="File must be an .ics file")
    
    content = await file.read()
    try:
        events = parse_ics(content)
        return {"events": events, "count": len(events)}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to parse calendar: {str(e)}")
