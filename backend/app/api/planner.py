from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.db.database import get_db
from app.models.user import User as UserModel
from app.models.task import Task as TaskModel
from app.models.habit import Habit as HabitModel
from app.models.plan import Plan as PlanModel
from app import schemas
from app.utils.security import get_current_user
from app.services.llm_service import generate_plan_from_llm
from datetime import date
import json

router = APIRouter()

@router.post("/generate", response_model=schemas.Plan)
async def generate_plan(db: Session = Depends(get_db), current_user: UserModel = Depends(get_current_user)):
    # Fetch data
    tasks = db.query(TaskModel).filter(TaskModel.user_id == current_user.id, TaskModel.status == "pending").all()
    habits = db.query(HabitModel).filter(HabitModel.user_id == current_user.id).all()
    
    # Prepare data for LLM
    user_profile = {
        "wake_time": current_user.wake_time,
        "sleep_time": current_user.sleep_time,
        "name": current_user.full_name
    }
    
    task_list = [{"title": t.title, "category": t.category, "due_date": t.due_date} for t in tasks]
    habit_list = [{"name": h.name, "streak": h.streak} for h in habits]
    
    # Call LLM
    schedule = await generate_plan_from_llm(user_profile, task_list, habit_list)
    
    # Save Plan
    today = date.today().isoformat()
    
    # Check if plan exists
    existing_plan = db.query(PlanModel).filter(PlanModel.user_id == current_user.id, PlanModel.date == today).first()
    if existing_plan:
        existing_plan.schedule_json = schedule
        db.commit()
        db.refresh(existing_plan)
        return existing_plan
    else:
        new_plan = PlanModel(date=today, schedule_json=schedule, user_id=current_user.id)
        db.add(new_plan)
        db.commit()
        db.refresh(new_plan)
        return new_plan

@router.get("/today", response_model=schemas.Plan)
def get_today_plan(db: Session = Depends(get_db), current_user: UserModel = Depends(get_current_user)):
    today = date.today().isoformat()
    plan = db.query(PlanModel).filter(PlanModel.user_id == current_user.id, PlanModel.date == today).first()
    if not plan:
        raise HTTPException(status_code=404, detail="Plan not generated for today")
    return plan
