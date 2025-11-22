# SmartLife OS

SmartLife OS is an AI-powered Personal Operating System designed to manage your daily life, tasks, habits, and schedule.

## Features

- **Task Management**: Create, edit, and track tasks with categories.
- **Habit Tracking**: Track daily habits and streaks.
- **AI Daily Planner**: Generate a structured daily schedule based on your tasks and habits using local LLM.
- **AI Assistant**: Chat with an AI assistant for help and guidance.
- **Calendar Integration**: Import .ics files (Backend support).

## Tech Stack

- **Backend**: FastAPI, SQLite, SQLAlchemy, Python
- **Frontend**: React, Vite, Tailwind CSS
- **AI**: Ollama (Local) or Mock
- **Deployment**: Render (Backend), Vercel (Frontend)

## Setup Instructions

### Backend

1. Navigate to `backend`:
   ```bash
   cd backend
   ```
2. Create virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # Windows: .\venv\Scripts\activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the server:
   ```bash
   uvicorn app.main:app --reload
   ```

### Frontend

1. Navigate to `frontend`:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

## Deployment

### Backend (Render)
- Build Command: `pip install -r requirements.txt`
- Start Command: `uvicorn app.main:app --host 0.0.0.0 --port 10000`

### Frontend (Vercel)
- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
