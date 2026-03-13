# ReWearth Backend API

FastAPI backend for the ReWearth clothing swap platform with coin system, structured chat, and OTP verification.

## Features

- **Coin System**: Users start with 120 coins, each swap costs 20 coins per user
- **Structured Chat**: Predefined message types only, no free text
- **Swap State Machine**: Strict workflow validation
- **OTP Verification**: Secure swap confirmation system
- **PostgreSQL Database**: Using Supabase with SQLAlchemy ORM

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Configure environment:
```bash
cp .env.example .env
# Edit .env with your database credentials
```

3. Run the server:
```bash
uvicorn app.main:app --reload
```

4. Access API documentation:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## API Endpoints

### Users
- `POST /users/` - Create new user (starts with 120 coins)
- `GET /users/{user_id}` - Get user details
- `GET /users/` - List all users

### Wardrobe
- `POST /wardrobe/` - Add wardrobe item
- `GET /wardrobe/{item_id}` - Get item details
- `GET /wardrobe/user/{user_id}` - Get user's wardrobe
- `GET /wardrobe/` - List available items

### Swaps
- `POST /swaps/create` - Create swap (status: negotiating)
- `GET /swaps/{swap_id}` - Get swap details
- `GET /swaps/user/{user_id}` - Get user's swaps
- `POST /swaps/generate-otp` - Generate OTP for confirmation
- `POST /swaps/verify-otp` - Verify OTP and complete swap

### Chat
- `POST /chat/send-message` - Send structured message
- `GET /chat/swap/{swap_id}` - Get swap conversation

## Swap Workflow

1. **negotiating** - Initial state, users exchange messages
2. **agreed** - Both users sent ACCEPT_SWAP, coins deducted
3. **scheduled** - Meeting time/location confirmed
4. **pending_confirmation** - Waiting for OTP verification
5. **completed** - Both users verified OTP, item marked unavailable

## Message Types

- ASK_CONDITION, ASK_SIZE, ASK_MORE_PHOTOS
- OFFER_SWAP, ACCEPT_SWAP, REJECT_SWAP
- PROPOSE_TIME, PROPOSE_LOCATION, CONFIRM_MEETING
- READY_TO_SWAP, NOT_ELIGIBLE_SWAP

## Coin System Rules

- Default coins: 120 per user
- Swap cost: 20 coins per user
- Deduction: After both users ACCEPT_SWAP
- Validation: Automatic eligibility check

## Database Models

- **User**: id, email, username, avatar_url, bio, coins, created_at
- **WardrobeItem**: id, user_id, title, description, category, size, condition, image_url, is_available, created_at
- **Swap**: id, item_id, requester_id, owner_id, status, coins_deducted, otp_requester, otp_owner, confirmed_requester, confirmed_owner, created_at
- **ChatMessage**: id, swap_id, sender_id, message_type, created_at
