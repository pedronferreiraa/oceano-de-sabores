from datetime import datetime, timezone
from typing import Optional
from pydantic import BaseModel, Field, ConfigDict, HttpUrl
import uuid


class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


class ProductBase(BaseModel):
    name: str
    category: str
    subcategory: str
    description: str
    price: float
    image: Optional[HttpUrl] | None = None
    featured: bool = False
    unit: str


class ProductCreate(ProductBase):
    pass


class ProductUpdate(BaseModel):
    name: Optional[str] = None
    category: Optional[str] = None
    subcategory: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = None
    image: Optional[HttpUrl] | None = None
    featured: Optional[bool] = None
    unit: Optional[str] = None


class Product(ProductBase):
    model_config = ConfigDict(from_attributes=True)

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class TokenData(BaseModel):
    email: str | None = None


class User(BaseModel):
    email: str
    is_admin: bool = True

