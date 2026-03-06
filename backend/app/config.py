from pathlib import Path
from dotenv import load_dotenv
import os


ROOT_DIR = Path(__file__).resolve().parent.parent
ENV_PATH = ROOT_DIR / ".env"

if ENV_PATH.exists():
    load_dotenv(ENV_PATH)


class Settings:
    mongo_url: str = os.getenv("MONGO_URL", "mongodb://localhost:27017")
    db_name: str = os.getenv("DB_NAME", "oceano_de_sabores")

    cors_origins: list[str] = os.getenv("CORS_ORIGINS", "*").split(",")

    # Auth
    secret_key: str = os.getenv("SECRET_KEY", "change-me-in-production")
    algorithm: str = "HS256"
    access_token_expire_minutes: int = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "60"))
    admin_email: str = os.getenv("ADMIN_EMAIL", "admin@oceanodesabores.com.br")
    admin_password: str = os.getenv("ADMIN_PASSWORD", "admin123")

    # Media / uploads
    media_root: Path = ROOT_DIR / "media"
    media_url_prefix: str = "/media"


settings = Settings()

