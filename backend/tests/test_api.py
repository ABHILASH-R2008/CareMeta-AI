import os
from datetime import datetime
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

os.environ["DATABASE_URL"] = "sqlite://"
from app.database import Base, get_db
from app.main import app

engine = create_engine("sqlite://", connect_args={"check_same_thread": False}, poolclass=StaticPool)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def override_get_db():
    Base.metadata.create_all(bind=engine)
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()

app.dependency_overrides[get_db] = override_get_db

@pytest.fixture()
def client():
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    with TestClient(app) as test_client:
        yield test_client

def test_create_list_complete_delete(client):
    response = client.post("/api/reminders", json={
        "title": "Medicine", "due_at": "2030-01-01T08:00:00", "language": "en"
    })
    assert response.status_code == 201
    reminder_id = response.json()["id"]
    assert client.get("/api/reminders").status_code == 200
    assert client.patch(f"/api/reminders/{reminder_id}/complete").json()["is_completed"] is True
    assert client.get("/api/reminders?completed=true").json()[0]["id"] == reminder_id
    assert client.delete(f"/api/reminders/{reminder_id}").status_code == 204
    assert client.get(f"/api/reminders/{reminder_id}").status_code == 404

def test_validation_and_missing_record(client):
    assert client.post("/api/reminders", json={"title": " ", "due_at": "2030-01-01T08:00:00"}).status_code == 422
    assert client.get("/api/reminders/999").status_code == 404
