from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pathlib import Path

from config import CORS_ORIGINS, UPLOADS_DIR
from routers import pdf_routes, url_routes, analysis_routes, chat_routes

app = FastAPI(title="GenAI Research Paper Explainer", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(pdf_routes.router, prefix="/api", tags=["PDF"])
app.include_router(url_routes.router, prefix="/api", tags=["URL"])
app.include_router(analysis_routes.router, prefix="/api", tags=["Analysis"])
app.include_router(chat_routes.router, prefix="/api", tags=["Chat"])

if UPLOADS_DIR.exists():
    app.mount("/uploads", StaticFiles(directory=str(UPLOADS_DIR)), name="uploads")


@app.get("/")
def root():
    return {
        "message": "GenAI Research Paper Explainer API",
        "docs": "/docs",
        "health": "/health",
        "frontend": "http://localhost:5173",
    }


@app.get("/health")
def health():
    return {"status": "ok"}
