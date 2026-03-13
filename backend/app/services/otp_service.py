from sqlalchemy.orm import Session
from fastapi import HTTPException
from ..models import Swap, User
from ..utils.otp_generator import generate_otp
from .swap_service import complete_swap

def generate_and_save_otp(db: Session, swap: Swap, user: User) -> int:
    """Generate OTP and save it to the swap record"""
    otp = generate_otp()
    
    # Determine if user is requester or owner
    if user.id == swap.requester_id:
        swap.otp_requester = otp
    elif user.id == swap.owner_id:
        swap.otp_owner = otp
    else:
        raise HTTPException(status_code=403, detail="User not part of this swap")
    
    db.commit()
    db.refresh(swap)
    return otp

def verify_otp(db: Session, swap: Swap, user: User, otp: int) -> bool:
    """Verify OTP and mark user as confirmed"""
    # Check if user is requester or owner
    if user.id == swap.requester_id:
        if swap.otp_requester != otp:
            raise HTTPException(status_code=400, detail="Invalid OTP")
        swap.confirmed_requester = True
    elif user.id == swap.owner_id:
        if swap.otp_owner != otp:
            raise HTTPException(status_code=400, detail="Invalid OTP")
        swap.confirmed_owner = True
    else:
        raise HTTPException(status_code=403, detail="User not part of this swap")
    
    db.commit()
    db.refresh(swap)
    
    # If both confirmed, complete the swap
    if swap.confirmed_requester and swap.confirmed_owner:
        complete_swap(db, swap)
    
    return True
