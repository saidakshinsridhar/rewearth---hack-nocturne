from sqlalchemy import Column, Integer, String, Boolean, ForeignKey, DateTime, Enum as SQLEnum
from sqlalchemy.orm import relationship
from datetime import datetime
import enum
from .database import Base

class SwapStatus(str, enum.Enum):
    NEGOTIATING = "negotiating"
    AGREED = "agreed"
    SCHEDULED = "scheduled"
    PENDING_CONFIRMATION = "pending_confirmation"
    COMPLETED = "completed"
    CANCELLED = "cancelled"

class MessageType(str, enum.Enum):
    ASK_CONDITION = "ASK_CONDITION"
    ASK_SIZE = "ASK_SIZE"
    ASK_MORE_PHOTOS = "ASK_MORE_PHOTOS"
    OFFER_SWAP = "OFFER_SWAP"
    ACCEPT_SWAP = "ACCEPT_SWAP"
    REJECT_SWAP = "REJECT_SWAP"
    PROPOSE_TIME = "PROPOSE_TIME"
    PROPOSE_LOCATION = "PROPOSE_LOCATION"
    CONFIRM_MEETING = "CONFIRM_MEETING"
    READY_TO_SWAP = "READY_TO_SWAP"
    NOT_ELIGIBLE_SWAP = "NOT_ELIGIBLE_SWAP"

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    username = Column(String, unique=True, index=True, nullable=False)
    avatar_url = Column(String, nullable=True)
    bio = Column(String, nullable=True)
    coins = Column(Integer, default=120, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    
    wardrobe_items = relationship("WardrobeItem", back_populates="owner")
    requested_swaps = relationship("Swap", foreign_keys="Swap.requester_id", back_populates="requester")
    owned_swaps = relationship("Swap", foreign_keys="Swap.owner_id", back_populates="owner")
    messages = relationship("ChatMessage", back_populates="sender")

class WardrobeItem(Base):
    __tablename__ = "wardrobe_items"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    title = Column(String, nullable=False)
    description = Column(String, nullable=True)
    category = Column(String, nullable=False)
    size = Column(String, nullable=False)
    condition = Column(String, nullable=False)
    image_url = Column(String, nullable=True)
    is_available = Column(Boolean, default=True, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    
    owner = relationship("User", back_populates="wardrobe_items")
    swaps = relationship("Swap", back_populates="item")

class Swap(Base):
    __tablename__ = "swaps"
    
    id = Column(Integer, primary_key=True, index=True)
    item_id = Column(Integer, ForeignKey("wardrobe_items.id"), nullable=False)
    requester_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    owner_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    status = Column(String, default=SwapStatus.NEGOTIATING.value, nullable=False)
    coins_deducted = Column(Boolean, default=False, nullable=False)
    otp_requester = Column(Integer, nullable=True)
    otp_owner = Column(Integer, nullable=True)
    confirmed_requester = Column(Boolean, default=False, nullable=False)
    confirmed_owner = Column(Boolean, default=False, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    
    item = relationship("WardrobeItem", back_populates="swaps")
    requester = relationship("User", foreign_keys=[requester_id], back_populates="requested_swaps")
    owner = relationship("User", foreign_keys=[owner_id], back_populates="owned_swaps")
    messages = relationship("ChatMessage", back_populates="swap")

class ChatMessage(Base):
    __tablename__ = "chat_messages"
    
    id = Column(Integer, primary_key=True, index=True)
    swap_id = Column(Integer, ForeignKey("swaps.id"), nullable=False)
    sender_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    message_type = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow, nullable=False)
    
    swap = relationship("Swap", back_populates="messages")
    sender = relationship("User", back_populates="messages")
