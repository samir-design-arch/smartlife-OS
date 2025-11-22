from pydantic import BaseModel, EmailStr
from typing import List, Optional, Any

# User Schemas
class UserBase(BaseModel):
    email: EmailStr
    full_name: Optional[str] = None
    wake_time: Optional[str] = "07:00"
    sleep_time: Optional[str] = "23:00"

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    
    class Config:
        orm_mode = True

# Task Schemas
class TaskBase(BaseModel):
    title: str
    category: Optional[str] = "personal"
    status: Optional[str] = "pending"
    due_date: Optional[str] = None

class TaskCreate(TaskBase):
    pass

class TaskUpdate(BaseModel):
    title: Optional[str] = None
    category: Optional[str] = None
    status: Optional[str] = None
    due_date: Optional[str] = None

class Task(TaskBase):
    id: int
    user_id: int

    class Config:
        orm_mode = True

# Habit Schemas
class HabitBase(BaseModel):
    name: str
    streak: Optional[int] = 0
    history: Optional[List[str]] = []

class HabitCreate(HabitBase):
    pass

class HabitUpdate(BaseModel):
    name: Optional[str] = None
    streak: Optional[int] = None
    history: Optional[List[str]] = None

class Habit(HabitBase):
    id: int
    user_id: int

    class Config:
        orm_mode = True

# Plan Schemas
class PlanBase(BaseModel):
    date: str
    schedule_json: Any

class PlanCreate(PlanBase):
    pass

class Plan(PlanBase):
    id: int
    user_id: int

    class Config:
        orm_mode = True
