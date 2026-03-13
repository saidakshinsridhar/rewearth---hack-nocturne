# ReWearth Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Prerequisites
- Python 3.9+ installed
- Node.js 18+ installed
- PostgreSQL database (or use Supabase)

---

## Backend Setup

### 1. Navigate to backend directory
```bash
cd backend
```

### 2. Install Python dependencies
```bash
pip install -r requirements.txt
```

### 3. Configure database
```bash
cp .env.example .env
```

Edit `.env` file:
```env
DATABASE_URL=postgresql://user:password@localhost:5432/rewearth
```

### 4. Initialize database
```bash
python -c "from app.database import engine, Base; from app.models import *; Base.metadata.create_all(bind=engine)"
```

### 5. Start backend server
```bash
# Windows
run.bat

# Linux/Mac
chmod +x run.sh
./run.sh
```

✅ Backend running at: http://localhost:8000
📚 API Docs: http://localhost:8000/docs

---

## Frontend Setup

### 1. Navigate to project root
```bash
cd ..
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure API URL
```bash
cp .env.example .env
```

Edit `.env` file:
```env
VITE_API_URL=http://localhost:8000
```

### 4. Start frontend
```bash
npm run dev
```

✅ Frontend running at: http://localhost:5173

---

## Quick Test

### Test Backend API

Visit http://localhost:8000/docs and try:

1. **Create a user** (POST /users/)
```json
{
  "email": "alice@example.com",
  "username": "alice",
  "avatar_url": "https://example.com/avatar.jpg",
  "bio": "Love sustainable fashion!"
}
```

2. **Create wardrobe item** (POST /wardrobe/)
```json
{
  "user_id": 1,
  "title": "Vintage Denim Jacket",
  "description": "Classic 90s style",
  "category": "Outerwear",
  "size": "M",
  "condition": "Good",
  "image_url": "https://example.com/jacket.jpg"
}
```

3. **Create swap** (POST /swaps/create)
```json
{
  "item_id": 1,
  "requester_id": 2
}
```

4. **Send message** (POST /chat/send-message)
```json
{
  "swap_id": 1,
  "sender_id": 1,
  "message_type": "OFFER_SWAP"
}
```

---

## Using Docker (Alternative)

### Start everything with Docker Compose

```bash
cd backend
docker-compose up
```

This starts:
- Backend API on port 8000
- PostgreSQL database on port 5432

---

## Key Features to Test

### 1. Coin System
- Users start with 120 coins
- Each swap costs 20 coins per user
- Coins deducted after both users ACCEPT_SWAP

### 2. Structured Chat
- Only predefined message types allowed
- No free text messages
- Messages rendered to human-readable text

### 3. Swap Workflow
```
negotiating → agreed → scheduled → pending_confirmation → completed
```

### 4. OTP Verification
- Generate 4-digit OTP
- Both users must verify to complete swap
- Item marked unavailable after completion

---

## Troubleshooting

### Backend won't start
- Check Python version: `python --version` (need 3.9+)
- Verify database connection in `.env`
- Check if port 8000 is available

### Frontend won't start
- Check Node version: `node --version` (need 18+)
- Run `npm install` again
- Check if port 5173 is available

### CORS errors
- Ensure backend is running
- Check VITE_API_URL in frontend `.env`
- Verify CORS settings in `backend/app/main.py`

### Database errors
- Ensure PostgreSQL is running
- Check DATABASE_URL format
- Run database initialization command again

---

## Next Steps

1. ✅ Read [INTEGRATION.md](INTEGRATION.md) for detailed integration guide
2. ✅ Read [backend/DEPLOYMENT.md](backend/DEPLOYMENT.md) for deployment
3. ✅ Explore API docs at http://localhost:8000/docs
4. ✅ Test all features in the frontend UI

---

## Project Structure

```
rewearth/
├── backend/                 # FastAPI backend
│   ├── app/
│   │   ├── main.py         # FastAPI app
│   │   ├── models.py       # Database models
│   │   ├── schemas.py      # Pydantic schemas
│   │   ├── database.py     # Database config
│   │   ├── routes/         # API endpoints
│   │   ├── services/       # Business logic
│   │   └── utils/          # Utilities
│   ├── tests/              # Backend tests
│   └── requirements.txt    # Python dependencies
├── src/                    # React frontend
│   ├── app/
│   │   ├── pages/          # Page components
│   │   └── components/     # UI components
│   ├── services/
│   │   └── api.ts          # API client
│   └── hooks/              # Custom React hooks
└── package.json            # Node dependencies
```

---

## Support

- 📖 Documentation: See INTEGRATION.md
- 🐛 Issues: Check troubleshooting section
- 💬 Questions: Review API docs at /docs endpoint

Happy swapping! 🌱👕♻️
