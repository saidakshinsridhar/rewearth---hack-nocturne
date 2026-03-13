# ReWearth Backend Deployment Guide

## Prerequisites

- Python 3.9+
- PostgreSQL database (Supabase recommended)
- pip or uv package manager

## Local Development Setup

### 1. Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Configure Environment

```bash
cp .env.example .env
```

Edit `.env` with your database credentials:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/rewearth
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
```

### 3. Initialize Database

```bash
# Create tables
python -c "from app.database import engine, Base; from app.models import *; Base.metadata.create_all(bind=engine)"
```

Or use Alembic for migrations:

```bash
alembic init alembic
alembic revision --autogenerate -m "Initial migration"
alembic upgrade head
```

### 4. Run Development Server

**Windows:**
```bash
run.bat
```

**Linux/Mac:**
```bash
chmod +x run.sh
./run.sh
```

Or manually:
```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 5. Access API Documentation

- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Testing

Run tests with pytest:

```bash
pytest tests/
```

## Production Deployment

### Supabase Setup

1. Create a new Supabase project
2. Get your database connection string from Settings > Database
3. Update `DATABASE_URL` in `.env`

### Deploy to Cloud

#### Option 1: Railway

1. Install Railway CLI
2. Run `railway init`
3. Run `railway up`
4. Set environment variables in Railway dashboard

#### Option 2: Render

1. Create new Web Service
2. Connect your repository
3. Set build command: `pip install -r requirements.txt`
4. Set start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
5. Add environment variables

#### Option 3: Docker

```dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
```

Build and run:
```bash
docker build -t rewearth-backend .
docker run -p 8000:8000 --env-file .env rewearth-backend
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| DATABASE_URL | PostgreSQL connection string | Yes |
| SUPABASE_URL | Supabase project URL | Optional |
| SUPABASE_KEY | Supabase API key | Optional |

## API Endpoints Summary

### Users
- `POST /users/` - Create user
- `GET /users/{user_id}` - Get user
- `GET /users/` - List users

### Wardrobe
- `POST /wardrobe/` - Add item
- `GET /wardrobe/{item_id}` - Get item
- `GET /wardrobe/user/{user_id}` - User's wardrobe
- `GET /wardrobe/` - Available items

### Swaps
- `POST /swaps/create` - Create swap
- `GET /swaps/{swap_id}` - Get swap
- `GET /swaps/user/{user_id}` - User's swaps
- `POST /swaps/generate-otp` - Generate OTP
- `POST /swaps/verify-otp` - Verify OTP

### Chat
- `POST /chat/send-message` - Send message
- `GET /chat/swap/{swap_id}` - Get messages

## Security Considerations

1. **CORS**: Update `allow_origins` in `main.py` for production
2. **Authentication**: Implement JWT or OAuth2 for user authentication
3. **Rate Limiting**: Add rate limiting middleware
4. **Input Validation**: All inputs validated via Pydantic schemas
5. **SQL Injection**: Protected by SQLAlchemy ORM
6. **Environment Variables**: Never commit `.env` file

## Monitoring

- Health check endpoint: `GET /health`
- Add logging middleware for request tracking
- Use Sentry or similar for error tracking

## Troubleshooting

### Database Connection Issues
- Verify DATABASE_URL format
- Check PostgreSQL is running
- Ensure firewall allows connections

### Import Errors
- Verify all dependencies installed
- Check Python version (3.9+)

### OTP Not Working
- Verify swap status is `pending_confirmation`
- Check both users are part of swap
- Ensure OTP matches exactly
