from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine
from .models import Base
from .routes import users, swaps, chat, wardrobe

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="ReWearth API",
    description="Backend API for ReWearth clothing swap platform",
    version="1.0.0"
)

# CORS middleware - Configure for production
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:3000",
        "https://*.vercel.app",
        "https://*.netlify.app",
        "https://*.railway.app",
        "*"  # Remove this in production and specify exact domains
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(users.router)
app.include_router(wardrobe.router)
app.include_router(swaps.router)
app.include_router(chat.router)

@app.get("/")
def root():
    return {
        "message": "Welcome to ReWearth API",
        "version": "1.0.0",
        "docs": "/docs",
        "status": "running"
    }

@app.get("/health")
def health_check():
    return {"status": "healthy"}
