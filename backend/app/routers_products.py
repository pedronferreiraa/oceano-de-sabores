from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status
from bson import ObjectId

from .db import get_db
from .schemas import Product, ProductCreate, ProductUpdate


router = APIRouter(prefix="/api/products", tags=["products"])


def _serialize_product(doc) -> Product:
    if not doc:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Produto não encontrado")

    # Support both Mongo _id and explicit id field
    pid = str(doc.get("id") or doc.get("_id"))
    return Product(
        id=pid,
        name=doc["name"],
        category=doc["category"],
        subcategory=doc["subcategory"],
        description=doc["description"],
        price=float(doc["price"]),
        image=doc.get("image"),
        featured=bool(doc.get("featured", False)),
        unit=doc["unit"],
    )


@router.get("/", response_model=List[Product])
async def list_products(
    category: Optional[str] = None,
    subcategory: Optional[str] = None,
    featured: Optional[bool] = None,
    db=Depends(get_db),
):
    query: dict = {}
    if category:
        query["category"] = category
    if subcategory:
        query["subcategory"] = subcategory
    if featured is not None:
        query["featured"] = featured

    docs = await db.products.find(query).to_list(1000)
    return [_serialize_product(doc) for doc in docs]


@router.get("/{product_id}", response_model=Product)
async def get_product(product_id: str, db=Depends(get_db)):
    # Try by explicit id field first, then by _id
    doc = await db.products.find_one({"id": product_id})
    if not doc:
        try:
            oid = ObjectId(product_id)
        except Exception:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Produto não encontrado")
        doc = await db.products.find_one({"_id": oid})

    return _serialize_product(doc)


@router.post("/", response_model=Product, status_code=status.HTTP_201_CREATED)
async def create_product(payload: ProductCreate, db=Depends(get_db)):
    product = Product(**payload.model_dump())
    doc = product.model_dump()
    await db.products.insert_one(doc)
    return product


@router.put("/{product_id}", response_model=Product)
async def update_product(product_id: str, payload: ProductUpdate, db=Depends(get_db)):
    update_data = {k: v for k, v in payload.model_dump(exclude_unset=True).items()}
    if not update_data:
        return await get_product(product_id, db)  # type: ignore[arg-type]

    result = await db.products.update_one({"id": product_id}, {"$set": update_data})
    if result.matched_count == 0:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Produto não encontrado")

    updated = await db.products.find_one({"id": product_id})
    return _serialize_product(updated)


@router.delete("/{product_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_product(product_id: str, db=Depends(get_db)):
    result = await db.products.delete_one({"id": product_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Produto não encontrado")

