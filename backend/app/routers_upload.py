from pathlib import Path
from typing import Annotated

from fastapi import APIRouter, Depends, File, HTTPException, UploadFile, status

from .config import settings
from .routers_auth import get_current_admin
from .schemas import User


router = APIRouter(prefix="/api/upload", tags=["upload"])

MAX_FILE_SIZE = 5 * 1024 * 1024  # 5 MB
ALLOWED_CONTENT_TYPES = {"image/jpeg", "image/png", "image/webp"}


@router.post("/", status_code=status.HTTP_201_CREATED)
async def upload_image(
    file: Annotated[UploadFile, File(...)],
    _: User = Depends(get_current_admin),
):
    if file.content_type not in ALLOWED_CONTENT_TYPES:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Tipo de arquivo não suportado")

    contents = await file.read()
    if len(contents) > MAX_FILE_SIZE:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Arquivo muito grande (máx. 5MB)")

    settings.media_root.mkdir(parents=True, exist_ok=True)

    extension = Path(file.filename or "").suffix or ".jpg"
    safe_name = file.filename or "upload"
    target = settings.media_root / safe_name

    counter = 1
    while target.exists():
        target = settings.media_root / f"{Path(safe_name).stem}_{counter}{extension}"
        counter += 1

    with target.open("wb") as f:
        f.write(contents)

    url = f"{settings.media_url_prefix}/{target.name}"
    return {"url": url}

