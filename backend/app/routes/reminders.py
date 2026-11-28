from datetime import date, datetime, time, timedelta
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, Query, Response, status
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Reminder
from ..schemas import ReminderCreate, ReminderRead, ReminderUpdate

router = APIRouter(prefix="/api/reminders", tags=["reminders"])

@router.post("", response_model=ReminderRead, status_code=status.HTTP_201_CREATED)
def create_reminder(payload: ReminderCreate, db: Session = Depends(get_db)):
    reminder = Reminder(**payload.model_dump())
    db.add(reminder)
    db.commit()
    db.refresh(reminder)
    return reminder

@router.get("", response_model=list[ReminderRead])
def list_reminders(
    reminder_date: Optional[date] = Query(default=None, alias="date"),
    completed: Optional[bool] = None,
    db: Session = Depends(get_db),
):
    query = db.query(Reminder)
    if reminder_date is not None:
        start = datetime.combine(reminder_date, time.min)
        query = query.filter(Reminder.due_at >= start, Reminder.due_at < start + timedelta(days=1))
    if completed is not None:
        query = query.filter(Reminder.is_completed == completed)
    return query.order_by(Reminder.due_at.asc()).all()

@router.get("/{reminder_id}", response_model=ReminderRead)
def get_reminder(reminder_id: int, db: Session = Depends(get_db)):
    reminder = db.get(Reminder, reminder_id)
    if reminder is None:
        raise HTTPException(status_code=404, detail="Reminder not found")
    return reminder

@router.put("/{reminder_id}", response_model=ReminderRead)
def update_reminder(reminder_id: int, payload: ReminderUpdate, db: Session = Depends(get_db)):
    reminder = db.get(Reminder, reminder_id)
    if reminder is None:
        raise HTTPException(status_code=404, detail="Reminder not found")
    for key, value in payload.model_dump(exclude_unset=True).items():
        setattr(reminder, key, value)
    db.commit()
    db.refresh(reminder)
    return reminder

@router.delete("/{reminder_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_reminder(reminder_id: int, db: Session = Depends(get_db)):
    reminder = db.get(Reminder, reminder_id)
    if reminder is None:
        raise HTTPException(status_code=404, detail="Reminder not found")
    db.delete(reminder)
    db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)

@router.patch("/{reminder_id}/complete", response_model=ReminderRead)
def complete_reminder(reminder_id: int, db: Session = Depends(get_db)):
    reminder = db.get(Reminder, reminder_id)
    if reminder is None:
        raise HTTPException(status_code=404, detail="Reminder not found")
    reminder.is_completed = True
    db.commit()
    db.refresh(reminder)
    return reminder
