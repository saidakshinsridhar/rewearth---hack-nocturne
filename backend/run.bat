@echo off
REM ReWearth Backend Startup Script for Windows

echo Starting ReWearth Backend...
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
