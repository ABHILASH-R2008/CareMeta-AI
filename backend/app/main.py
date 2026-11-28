import logging
import os
from contextlib import asynccontextmanager
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from sqlalchemy.exc import SQLAlchemyError
from . import models
from .database import Base, engine
from .routes.reminders import router as reminders_router

logging.basicConfig(level=os.getenv("LOG_LEVEL", "INFO"))
logger = logging.getLogger(__name__)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Create missing tables for the initial version; use migrations for future schema changes.
    Base.metadata.create_all(bind=engine)
    yield

app = FastAPI(title="CareMate AI API", version="1.0.0", lifespan=lifespan)

origins = [item.strip() for item in os.getenv("CORS_ORIGINS", "http://localhost:5500,http://127.0.0.1:5500,http://localhost:8000").split(",") if item.strip()]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.exception_handler(SQLAlchemyError)
async def database_error_handler(request: Request, exc: SQLAlchemyError):
    logger.exception("Database operation failed")
    return JSONResponse(status_code=503, content={"detail": "Database operation failed. Check database availability and configuration."})

@app.get("/health")
def health():
    return {"status": "ok", "service": "CareMate AI API"}

app.include_router(reminders_router)
