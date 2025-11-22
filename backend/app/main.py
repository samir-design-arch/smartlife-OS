from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.db.database import engine, Base
from app.api import auth, tasks, habits, planner, chat, calendar

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="SmartLife OS API")

# CORS
origins = [
    "http://localhost:5173",
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/auth", tags=["Authentication"])
app.include_router(tasks.router, prefix="/tasks", tags=["Tasks"])
app.include_router(habits.router, prefix="/habits", tags=["Habits"])
app.include_router(planner.router, prefix="/plan", tags=["Planner"])
app.include_router(chat.router, prefix="/chat", tags=["Chat"])
app.include_router(calendar.router, prefix="/calendar", tags=["Calendar"])

@app.get("/")
def read_root():
    return {"message": "Welcome to SmartLife OS API"}
