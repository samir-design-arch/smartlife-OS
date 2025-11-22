from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from app.db.database import get_db
from app.models.habit import Habit as HabitModel
from app.models.user import User as UserModel
from app import schemas
from app.utils.security import get_current_user
from datetime import date

router = APIRouter()

@router.post("/", response_model=schemas.Habit)
def create_habit(habit: schemas.HabitCreate, db: Session = Depends(get_db), current_user: UserModel = Depends(get_current_user)):
    db_habit = HabitModel(**habit.dict(), user_id=current_user.id)
    db.add(db_habit)
    db.commit()
    db.refresh(db_habit)
    return db_habit

@router.get("/", response_model=List[schemas.Habit])
def read_habits(skip: int = 0, limit: int = 100, db: Session = Depends(get_db), current_user: UserModel = Depends(get_current_user)):
    habits = db.query(HabitModel).filter(HabitModel.user_id == current_user.id).offset(skip).limit(limit).all()
    return habits

@router.put("/{habit_id}", response_model=schemas.Habit)
def update_habit(habit_id: int, habit_update: schemas.HabitUpdate, db: Session = Depends(get_db), current_user: UserModel = Depends(get_current_user)):
    db_habit = db.query(HabitModel).filter(HabitModel.id == habit_id, HabitModel.user_id == current_user.id).first()
    if db_habit is None:
        raise HTTPException(status_code=404, detail="Habit not found")
    
    update_data = habit_update.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_habit, key, value)
    
    db.add(db_habit)
    db.commit()
    db.refresh(db_habit)
    return db_habit

@router.post("/{habit_id}/complete")
def complete_habit(habit_id: int, db: Session = Depends(get_db), current_user: UserModel = Depends(get_current_user)):
    db_habit = db.query(HabitModel).filter(HabitModel.id == habit_id, HabitModel.user_id == current_user.id).first()
    if db_habit is None:
        raise HTTPException(status_code=404, detail="Habit not found")
    
    today = date.today().isoformat()
    history = db_habit.history or []
    
    if today not in history:
        history.append(today)
        db_habit.history = history
        db_habit.streak += 1
        db.add(db_habit)
        db.commit()
        db.refresh(db_habit)
    
    return {"message": "Habit marked as completed", "streak": db_habit.streak}

@router.delete("/{habit_id}")
def delete_habit(habit_id: int, db: Session = Depends(get_db), current_user: UserModel = Depends(get_current_user)):
    db_habit = db.query(HabitModel).filter(HabitModel.id == habit_id, HabitModel.user_id == current_user.id).first()
    if db_habit is None:
        raise HTTPException(status_code=404, detail="Habit not found")
    
    db.delete(db_habit)
    db.commit()
    return {"message": "Habit deleted successfully"}
