import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from .config import settings
from .routers_auth import router as auth_router
from .routers_products import router as products_router
from .routers_status import router as status_router
from .routers_upload import router as upload_router


logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)
logger = logging.getLogger(__name__)


app = FastAPI(title="Oceano de Sabores API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(status_router)
app.include_router(products_router)
app.include_router(auth_router)
app.include_router(upload_router)

if settings.media_root.exists():
    app.mount(settings.media_url_prefix, StaticFiles(directory=str(settings.media_root)), name="media")

