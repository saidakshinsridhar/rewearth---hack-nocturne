from sqlalchemy.orm import Session
from fastapi import HTTPException
from ..models import Swap, SwapStatus, User, WardrobeItem
from .coin_service import check_coin_eligibility, deduct_coins

# State machine: allowed transitions
ALLOWED_TRANSITIONS = {
    SwapStatus.NEGOTIATING.value: [SwapStatus.AGREED.value, SwapStatus.CANCELLED.value],
    SwapStatus.AGREED.value: [SwapStatus.SCHEDULED.value, SwapStatus.CANCELLED.value],
    SwapStatus.SCHEDULED.value: [SwapStatus.PENDING_CONFIRMATION.value, SwapStatus.CANCELLED.value],
    SwapStatus.PENDING_CONFIRMATION.value: [SwapStatus.COMPLETED.value, SwapStatus.CANCELLED.value],
    SwapStatus.COMPLETED.value: [],
    SwapStatus.CANCELLED.value: []
}

def validate_status_transition(current_status: str, new_status: str) -> bool:
    """Validate if a status transition is allowed"""
    allowed = ALLOWED_TRANSITIONS.get(current_status, [])
    return new_status in allowed

def transition_swap_status(db: Session, swap: Swap, new_status: str) -> Swap:
    """Transition swap to a new status with validation"""
    if not validate_status_transition(swap.status, new_status):
        raise HTTPException(
            status_code=400,
            detail=f"Invalid status transition from {swap.status} to {new_status}"
        )
    
    swap.status = new_status
    db.commit()
    db.refresh(swap)
    return swap

def process_swap_agreement(db: Session, swap: Swap, requester: User, owner: User) -> bool:
    """Process swap agreement and deduct coins if eligible"""
    # Check if coins already deducted
    if swap.coins_deducted:
        return True
    
    # Check coin eligibility
    if not check_coin_eligibility(requester, owner):
        return False
    
    # Deduct coins
    if deduct_coins(db, requester, owner):
        swap.coins_deducted = True
        swap.status = SwapStatus.SCHEDULED.value
        db.commit()
        db.refresh(swap)
        return True
    
    return False

def complete_swap(db: Session, swap: Swap) -> Swap:
    """Complete the swap and mark item as unavailable"""
    if swap.status != SwapStatus.PENDING_CONFIRMATION.value:
        raise HTTPException(
            status_code=400,
            detail="Swap must be in pending_confirmation status to complete"
        )
    
    if not (swap.confirmed_requester and swap.confirmed_owner):
        raise HTTPException(
            status_code=400,
            detail="Both users must confirm before completing swap"
        )
    
    # Mark item as unavailable
    item = db.query(WardrobeItem).filter(WardrobeItem.id == swap.item_id).first()
    if item:
        item.is_available = False
    
    # Update swap status
    swap.status = SwapStatus.COMPLETED.value
    db.commit()
    db.refresh(swap)
    
    return swap
