from sqlalchemy import Column, Integer, String, ForeignKey, JSON
from sqlalchemy.orm import relationship
from app.db.database import Base

class Plan(Base):
    __tablename__ = "plans"

    id = Column(Integer, primary_key=True, index=True)
    date = Column(String, index=True) # YYYY-MM-DD
    schedule_json = Column(JSON)
    user_id = Column(Integer, ForeignKey("users.id"))

    owner = relationship("User", backref="plans")
