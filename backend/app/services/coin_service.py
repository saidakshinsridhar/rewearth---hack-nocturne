from sqlalchemy.orm import Session
from ..models import User

SWAP_COST = 20

def check_coin_eligibility(requester: User, owner: User) -> bool:
    """Check if both users have enough coins for a swap"""
    if requester.coins < SWAP_COST or owner.coins < SWAP_COST:
        return False
    return True

def deduct_coins(db: Session, requester: User, owner: User) -> bool:
    """Deduct coins from both users after swap agreement"""
    if not check_coin_eligibility(requester, owner):
        return False
    
    requester.coins -= SWAP_COST
    owner.coins -= SWAP_COST
    
    db.commit()
    db.refresh(requester)
    db.refresh(owner)
    
    return True
