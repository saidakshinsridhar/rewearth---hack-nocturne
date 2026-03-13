from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..models import WardrobeItem, User
from ..schemas import WardrobeItemCreate, WardrobeItemResponse

router = APIRouter(prefix="/wardrobe", tags=["wardrobe"])

@router.post("/", response_model=WardrobeItemResponse)
def create_wardrobe_item(item: WardrobeItemCreate, db: Session = Depends(get_db)):
    """Create a new wardrobe item"""
    # Verify user exists
    user = db.query(User).filter(User.id == item.user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    db_item = WardrobeItem(**item.model_dump())
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item

@router.get("/{item_id}", response_model=WardrobeItemResponse)
def get_wardrobe_item(item_id: int, db: Session = Depends(get_db)):
    """Get wardrobe item by ID"""
    item = db.query(WardrobeItem).filter(WardrobeItem.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    return item

@router.get("/user/{user_id}", response_model=List[WardrobeItemResponse])
def get_user_wardrobe(user_id: int, db: Session = Depends(get_db)):
    """Get all wardrobe items for a user"""
    items = db.query(WardrobeItem).filter(WardrobeItem.user_id == user_id).all()
    return items

@router.get("/", response_model=List[WardrobeItemResponse])
def list_available_items(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    """List all available wardrobe items"""
    items = db.query(WardrobeItem).filter(
        WardrobeItem.is_available == True
    ).offset(skip).limit(limit).all()
    return items
