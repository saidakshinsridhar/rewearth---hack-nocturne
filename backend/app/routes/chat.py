from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from ..database import get_db
from ..models import ChatMessage, Swap, User, MessageType, SwapStatus
from ..schemas import ChatMessageCreate, ChatMessageResponse
from ..services.chat_service import render_message
from ..services.swap_service import process_swap_agreement, transition_swap_status
from ..services.coin_service import check_coin_eligibility

router = APIRouter(prefix="/chat", tags=["chat"])

@router.post("/send-message", response_model=ChatMessageResponse)
def send_message(message_data: ChatMessageCreate, db: Session = Depends(get_db)):
    """Send a structured chat message"""
    # Verify swap exists
    swap = db.query(Swap).filter(Swap.id == message_data.swap_id).first()
    if not swap:
        raise HTTPException(status_code=404, detail="Swap not found")
    
    # Verify sender exists and is part of the swap
    sender = db.query(User).filter(User.id == message_data.sender_id).first()
    if not sender:
        raise HTTPException(status_code=404, detail="Sender not found")
    
    if sender.id not in [swap.requester_id, swap.owner_id]:
        raise HTTPException(status_code=403, detail="Sender not part of this swap")
    
    # Handle ACCEPT_SWAP logic
    if message_data.message_type == MessageType.ACCEPT_SWAP:
        # Check if both users have sent ACCEPT_SWAP
        existing_accepts = db.query(ChatMessage).filter(
            ChatMessage.swap_id == message_data.swap_id,
            ChatMessage.message_type == MessageType.ACCEPT_SWAP
        ).all()
        
        # Get the other user
        other_user_id = swap.owner_id if sender.id == swap.requester_id else swap.requester_id
        other_user = db.query(User).filter(User.id == other_user_id).first()
        
        # Check if other user already accepted
        other_accepted = any(msg.sender_id == other_user_id for msg in existing_accepts)
        
        if other_accepted and not swap.coins_deducted:
            # Both users accepted, check eligibility and deduct coins
            if not check_coin_eligibility(sender, other_user):
                # Send NOT_ELIGIBLE_SWAP message
                ineligible_message = ChatMessage(
                    swap_id=message_data.swap_id,
                    sender_id=message_data.sender_id,
                    message_type=MessageType.NOT_ELIGIBLE_SWAP
                )
                db.add(ineligible_message)
                db.commit()
                db.refresh(ineligible_message)
                
                return ChatMessageResponse(
                    id=ineligible_message.id,
                    swap_id=ineligible_message.swap_id,
                    sender_id=ineligible_message.sender_id,
                    message_type=ineligible_message.message_type,
                    rendered_text=render_message(ineligible_message.message_type),
                    created_at=ineligible_message.created_at
                )
            
            # Process agreement and deduct coins
            requester = db.query(User).filter(User.id == swap.requester_id).first()
            owner = db.query(User).filter(User.id == swap.owner_id).first()
            
            if process_swap_agreement(db, swap, requester, owner):
                # Transition to AGREED then SCHEDULED
                if swap.status == SwapStatus.NEGOTIATING:
                    transition_swap_status(db, swap, SwapStatus.AGREED)
    
    # Handle CONFIRM_MEETING logic
    if message_data.message_type == MessageType.CONFIRM_MEETING:
        if swap.status == SwapStatus.SCHEDULED:
            transition_swap_status(db, swap, SwapStatus.PENDING_CONFIRMATION)
    
    # Create and save message
    db_message = ChatMessage(**message_data.model_dump())
    db.add(db_message)
    db.commit()
    db.refresh(db_message)
    
    # Return message with rendered text
    return ChatMessageResponse(
        id=db_message.id,
        swap_id=db_message.swap_id,
        sender_id=db_message.sender_id,
        message_type=db_message.message_type,
        rendered_text=render_message(db_message.message_type),
        created_at=db_message.created_at
    )

@router.get("/swap/{swap_id}", response_model=List[ChatMessageResponse])
def get_swap_messages(swap_id: int, db: Session = Depends(get_db)):
    """Get all messages for a swap"""
    swap = db.query(Swap).filter(Swap.id == swap_id).first()
    if not swap:
        raise HTTPException(status_code=404, detail="Swap not found")
    
    messages = db.query(ChatMessage).filter(
        ChatMessage.swap_id == swap_id
    ).order_by(ChatMessage.created_at).all()
    
    return [
        ChatMessageResponse(
            id=msg.id,
            swap_id=msg.swap_id,
            sender_id=msg.sender_id,
            message_type=msg.message_type,
            rendered_text=render_message(msg.message_type),
            created_at=msg.created_at
        )
        for msg in messages
    ]
