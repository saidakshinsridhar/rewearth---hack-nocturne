from pydantic import BaseModel
from datetime import datetime
from typing import Optional

# User Schemas
class UserBase(BaseModel):
    email: str
    username: str
    avatar_url: Optional[str] = None
    bio: Optional[str] = None

class UserCreate(UserBase):
    pass

class UserResponse(UserBase):
    id: int
    coins: int
    created_at: datetime
    
    class Config:
        orm_mode = True

# Wardrobe Item Schemas
class WardrobeItemBase(BaseModel):
    title: str
    description: Optional[str] = None
    category: str
    size: str
    condition: str
    image_url: Optional[str] = None

class WardrobeItemCreate(WardrobeItemBase):
    user_id: int

class WardrobeItemResponse(WardrobeItemBase):
    id: int
    user_id: int
    is_available: bool
    created_at: datetime
    
    class Config:
        orm_mode = True

# Swap Schemas
class SwapCreate(BaseModel):
    item_id: int
    requester_id: int

class SwapResponse(BaseModel):
    id: int
    item_id: int
    requester_id: int
    owner_id: int
    status: str
    coins_deducted: bool
    confirmed_requester: bool
    confirmed_owner: bool
    created_at: datetime
    
    class Config:
        orm_mode = True

# Chat Message Schemas
class ChatMessageCreate(BaseModel):
    swap_id: int
    sender_id: int
    message_type: str

class ChatMessageResponse(BaseModel):
    id: int
    swap_id: int
    sender_id: int
    message_type: str
    rendered_text: str
    created_at: datetime
    
    class Config:
        orm_mode = True

# OTP Schemas
class OTPGenerate(BaseModel):
    swap_id: int
    user_id: int

class OTPVerify(BaseModel):
    swap_id: int
    user_id: int
    otp: int

class OTPResponse(BaseModel):
    otp: int
    message: str