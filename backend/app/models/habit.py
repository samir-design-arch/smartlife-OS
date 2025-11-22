from sqlalchemy import Column, Integer, String, ForeignKey, JSON
from sqlalchemy.orm import relationship
from app.db.database import Base

class Habit(Base):
    __tablename__ = "habits"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    streak = Column(Integer, default=0)
    history = Column(JSON, default=[]) # List of dates completed
    user_id = Column(Integer, ForeignKey("users.id"))

    owner = relationship("User", backref="habits")
