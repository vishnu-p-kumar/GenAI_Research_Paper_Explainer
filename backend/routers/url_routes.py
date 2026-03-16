from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from config import PROCESSED_DIR
from services.url_processor import process_url
from services.text_cleaner import clean_text
from services.text_chunker import chunk_text
from services.embedding_service import EmbeddingService
from services.vector_store import VectorStore
from routers.pdf_routes import _vector_stores, get_embedding_service

router = APIRouter()


class URLAnalyzeRequest(BaseModel):
    url: str


@router.post("/analyze-url")
async def analyze_url(req: URLAnalyzeRequest):
    result = process_url(req.url)
    if not result:
        raise HTTPException(400, "Failed to fetch or parse URL content")
    paper_id = result.get("paper_id", "")
    cleaned = clean_text(result.get("full_text", ""))
    result["cleaned_text"] = cleaned
    chunks = chunk_text(cleaned)
    result["chunks"] = chunks
    emb_svc = get_embedding_service()
    embeddings = emb_svc.embed_documents(chunks)
    vs = VectorStore()
    vs.create_index(embeddings, chunks)
    _vector_stores[paper_id] = vs
    processed_path = PROCESSED_DIR / f"{paper_id}.txt"
    processed_path.write_text(cleaned, encoding="utf-8")
    return {
        "paper_id": paper_id,
        "title": result.get("title", "Untitled"),
        "abstract": result.get("abstract", ""),
        "authors": result.get("authors", []),
        "sections": result.get("sections", []),
        "num_chunks": len(chunks),
    }
