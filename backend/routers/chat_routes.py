from fastapi import APIRouter, HTTPException, Query
from pydantic import BaseModel

from routers.pdf_routes import get_vector_store
from services.rag_pipeline import RAGPipeline
from services.ollama_service import OllamaService

router = APIRouter()
_rag = None
_ollama = None


def get_rag():
    global _rag
    if _rag is None:
        _rag = RAGPipeline()
    return _rag


def get_ollama():
    global _ollama
    if _ollama is None:
        _ollama = OllamaService()
    return _ollama


class ChatRequest(BaseModel):
    paper_id: str
    message: str


@router.post("/chat")
async def chat(req: ChatRequest):
    vs = get_vector_store(req.paper_id)
    if vs is None:
        raise HTTPException(404, "Paper not found. Upload or analyze URL first.")
    rag = get_rag()
    ollama = get_ollama()
    context_chunks = rag.retrieve(vs, req.message, top_k=5)
    context = "\n\n".join(context_chunks)
    response = await ollama.chat(req.message, context)
    return {"response": response, "sources": context_chunks[:3]}
