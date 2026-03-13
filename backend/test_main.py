from fastapi import FastAPI

app = FastAPI(
    title="ReWearth API Test",
    description="Simple test version",
    version="1.0.0"
)

@app.get("/")
def root():
    return {"message": "ReWearth API is running!", "status": "ok"}

@app.get("/health")
def health():
    return {"status": "healthy"}