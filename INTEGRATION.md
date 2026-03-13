# ReWearth Frontend-Backend Integration Guide

## Overview

This guide explains how to integrate the React frontend with the FastAPI backend for the ReWearth clothing swap platform.

## Architecture

```
Frontend (React + Vite)  <-->  Backend (FastAPI + PostgreSQL)
     Port 5173                      Port 8000
```

## Setup Instructions

### 1. Backend Setup

```bash
cd backend

# Install dependencies
pip install -r requirements.txt

# Configure environment
cp .env.example .env
# Edit .env with your database credentials

# Run backend
uvicorn app.main:app --reload
```

Backend will be available at: http://localhost:8000

### 2. Frontend Setup

```bash
# Install dependencies (if not already done)
npm install

# Configure API URL
cp .env.example .env
# Edit .env: VITE_API_URL=http://localhost:8000

# Run frontend
npm run dev
```

Frontend will be available at: http://localhost:5173

## API Integration

### API Client (`src/services/api.ts`)

The API client provides typed methods for all backend endpoints:

```typescript
import { api } from '../services/api';

// Create user
const user = await api.createUser({
  email: 'user@example.com',
  username: 'username',
});

// Create swap
const swap = await api.createSwap({
  item_id: 1,
  requester_id: user.id,
});

// Send message
const message = await api.sendMessage({
  swap_id: swap.id,
  sender_id: user.id,
  message_type: 'OFFER_SWAP',
});
```

### Custom Hooks

#### `useUser` Hook

```typescript
import { useUser } from '../hooks/useUser';

function ProfileComponent() {
  const { user, loading, error, refresh } = useUser(userId);
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  
  return <div>Coins: {user?.coins}</div>;
}
```

#### `useSwap` Hook

```typescript
import { useSwap } from '../hooks/useSwap';

function SwapComponent() {
  const { swap, messages, loading, error, refresh } = useSwap(swapId);
  
  return (
    <div>
      <div>Status: {swap?.status}</div>
      <div>Messages: {messages.length}</div>
    </div>
  );
}
```

## Key Features Integration

### 1. Coin System

**Backend:** Users start with 120 coins, swaps cost 20 coins per user

**Frontend Integration:**
```typescript
// Display user coins
const { user } = useUser(userId);
<div>Coins: {user?.coins}</div>

// Check eligibility before swap
const canSwap = user.coins >= 20;
```

### 2. Structured Chat

**Backend:** Only predefined message types allowed

**Frontend Integration:**
```typescript
const messageTypes = [
  'ASK_CONDITION',
  'ASK_SIZE',
  'OFFER_SWAP',
  'ACCEPT_SWAP',
  // ... etc
];

// Send structured message
await api.sendMessage({
  swap_id: swapId,
  sender_id: userId,
  message_type: 'ACCEPT_SWAP',
});
```

### 3. Swap Workflow

**State Machine:**
1. `negotiating` → Initial state
2. `agreed` → Both users accepted (coins deducted)
3. `scheduled` → Meeting arranged
4. `pending_confirmation` → Waiting for OTP
5. `completed` → Both verified OTP

**Frontend Integration:**
```typescript
// Create swap
const swap = await api.createSwap({
  item_id: itemId,
  requester_id: userId,
});

// Both users send ACCEPT_SWAP
await api.sendMessage({
  swap_id: swap.id,
  sender_id: userId,
  message_type: 'ACCEPT_SWAP',
});

// Generate OTP
const { otp } = await api.generateOTP({
  swap_id: swap.id,
  user_id: userId,
});

// Verify OTP
await api.verifyOTP({
  swap_id: swap.id,
  user_id: userId,
  otp: otp,
});
```

### 4. OTP Verification

**Backend:** 4-digit OTP for swap confirmation

**Frontend Integration:**
```typescript
// Generate OTP
const handleGenerateOTP = async () => {
  const { otp } = await api.generateOTP({
    swap_id: swapId,
    user_id: userId,
  });
  alert(`Your OTP: ${otp}`);
};

// Verify OTP
const handleVerifyOTP = async (otp: number) => {
  const result = await api.verifyOTP({
    swap_id: swapId,
    user_id: userId,
    otp: otp,
  });
  
  if (result.swap_completed) {
    alert('Swap completed successfully!');
  }
};
```

## Updated Pages

### MessagingPage

- Integrated with backend API
- Loads messages from database
- Sends structured messages
- Real-time coin validation
- OTP generation and verification

### MarketplacePage

Update to fetch items from backend:

```typescript
useEffect(() => {
  const loadItems = async () => {
    const items = await api.listAvailableItems();
    setItems(items);
  };
  loadItems();
}, []);
```

### ProfilePage

Update to show user data and coins:

```typescript
const { user } = useUser(userId);

<div>
  <h2>{user?.username}</h2>
  <p>Coins: {user?.coins}</p>
</div>
```

## Error Handling

```typescript
try {
  await api.sendMessage({...});
} catch (error: any) {
  if (error.message.includes('coins')) {
    // Show insufficient coins modal
  } else if (error.message.includes('not found')) {
    // Show not found error
  } else {
    // Generic error
    alert(error.message);
  }
}
```

## CORS Configuration

Backend is configured to allow all origins in development. For production, update `main.py`:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://your-frontend-domain.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## Testing

### Backend Tests
```bash
cd backend
pytest tests/
```

### Frontend Integration Testing
```bash
npm run test
```

## Deployment

### Backend
- Deploy to Railway, Render, or AWS
- Set DATABASE_URL environment variable
- Ensure PostgreSQL database is accessible

### Frontend
- Build: `npm run build`
- Deploy to Vercel, Netlify, or Cloudflare Pages
- Set VITE_API_URL to production backend URL

## Troubleshooting

### CORS Errors
- Ensure backend CORS is configured correctly
- Check API_BASE_URL in frontend

### Connection Refused
- Verify backend is running on port 8000
- Check firewall settings

### 404 Errors
- Verify API endpoints match between frontend and backend
- Check route definitions in backend

### Authentication Issues
- Implement JWT tokens for production
- Add authentication middleware to backend
- Store tokens in frontend (localStorage or cookies)

## Next Steps

1. Implement user authentication (JWT)
2. Add real-time updates (WebSockets)
3. Implement image upload for wardrobe items
4. Add push notifications for messages
5. Implement payment system for coin purchases
