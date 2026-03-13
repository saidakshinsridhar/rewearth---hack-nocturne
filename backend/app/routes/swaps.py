from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..models import Swap, User, WardrobeItem, SwapStatus
from ..schemas import SwapCreate, SwapResponse, OTPGenerate, OTPVerify, OTPResponse
from ..services.otp_service import generate_and_save_otp, verify_otp

router = APIRouter(prefix="/swaps", tags=["swaps"])

@router.post("/create", response_model=SwapResponse)
def create_swap(swap_data: SwapCreate, db: Session = Depends(get_db)):
    """Create a new swap with status 'negotiating'"""
    # Verify item exists and is available
    item = db.query(WardrobeItem).filter(WardrobeItem.id == swap_data.item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    
    if not item.is_available:
        raise HTTPException(status_code=400, detail="Item is not available for swap")
    
    # Verify requester exists
    requester = db.query(User).filter(User.id == swap_data.requester_id).first()
    if not requester:
        raise HTTPException(status_code=404, detail="Requester not found")
    
    # Prevent self-swap
    if item.user_id == swap_data.requester_id:
        raise HTTPException(status_code=400, detail="Cannot swap with yourself")
    
    # Create swap
    db_swap = Swap(
        item_id=swap_data.item_id,
        requester_id=swap_data.requester_id,
        owner_id=item.user_id,
        status=SwapStatus.NEGOTIATING.value
    )
    
    db.add(db_swap)
    db.commit()
    db.refresh(db_swap)
    return db_swap

@router.get("/{swap_id}", response_model=SwapResponse)
def get_swap(swap_id: int, db: Session = Depends(get_db)):
    """Get swap by ID"""
    swap = db.query(Swap).filter(Swap.id == swap_id).first()
    if not swap:
        raise HTTPException(status_code=404, detail="Swap not found")
    return swap

@router.get("/user/{user_id}", response_model=List[SwapResponse])
def get_user_swaps(user_id: int, db: Session = Depends(get_db)):
    """Get all swaps for a user (as requester or owner)"""
    swaps = db.query(Swap).filter(
        (Swap.requester_id == user_id) | (Swap.owner_id == user_id)
    ).all()
    return swaps

@router.post("/generate-otp", response_model=OTPResponse)
def generate_otp_endpoint(otp_data: OTPGenerate, db: Session = Depends(get_db)):
    """Generate OTP for swap confirmation"""
    swap = db.query(Swap).filter(Swap.id == otp_data.swap_id).first()
    if not swap:
        raise HTTPException(status_code=404, detail="Swap not found")
    
    if swap.status != SwapStatus.PENDING_CONFIRMATION.value:
        raise HTTPException(
            status_code=400,
            detail="Swap must be in pending_confirmation status to generate OTP"
        )
    
    user = db.query(User).filter(User.id == otp_data.user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    otp = generate_and_save_otp(db, swap, user)
    return OTPResponse(otp=otp, message="OTP generated successfully")

@router.post("/verify-otp")
def verify_otp_endpoint(otp_data: OTPVerify, db: Session = Depends(get_db)):
    """Verify OTP and complete swap if both users confirmed"""
    swap = db.query(Swap).filter(Swap.id == otp_data.swap_id).first()
    if not swap:
        raise HTTPException(status_code=404, detail="Swap not found")
    
    user = db.query(User).filter(User.id == otp_data.user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    verify_otp(db, swap, user, otp_data.otp)
    
    return {
        "message": "OTP verified successfully",
        "swap_completed": swap.status == SwapStatus.COMPLETED.value
    }
