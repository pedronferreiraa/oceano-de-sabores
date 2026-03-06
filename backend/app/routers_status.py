from typing import List
from fastapi import APIRouter, Depends
from datetime import datetime

from .db import get_db
from .schemas import StatusCheck, StatusCheckCreate


router = APIRouter(prefix="/api", tags=["status"])


@router.get("/")
async def root():
    return {"message": "Oceano de Sabores API"}


@router.post("/status", response_model=StatusCheck)
async def create_status_check(payload: StatusCheckCreate, db=Depends(get_db)):
    status_obj = StatusCheck(client_name=payload.client_name)
    doc = status_obj.model_dump()
    doc["timestamp"] = doc["timestamp"].isoformat()
    await db.status_checks.insert_one(doc)
    return status_obj


@router.get("/status", response_model=List[StatusCheck])
async def get_status_checks(db=Depends(get_db)):
    docs = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for d in docs:
        if isinstance(d.get("timestamp"), str):
            d["timestamp"] = datetime.fromisoformat(d["timestamp"])
    return [StatusCheck(**d) for d in docs]

