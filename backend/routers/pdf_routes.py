from fastapi import APIRouter, UploadFile, File, HTTPException
from pathlib import Path
import uuid

from config import UPLOADS_DIR, PROCESSED_DIR
from services.pdf_processor import process_pdf
from services.text_cleaner import clean_text
from services.text_chunker import chunk_text
from services.embedding_service import EmbeddingService
from services.vector_store import VectorStore

router = APIRouter()
_embedding_service = None
_vector_stores = {}


def get_embedding_service():
    global _embedding_service
    if _embedding_service is None:
        _embedding_service = EmbeddingService()
    return _embedding_service


def get_vector_store(paper_id: str):
    return _vector_stores.get(paper_id)


@router.post("/upload-paper")
async def upload_paper(file: UploadFile = File(...)):
    if not file.filename or not file.filename.lower().endswith(".pdf"):
        raise HTTPException(400, "Only PDF files are allowed")
    paper_id = str(uuid.uuid4())
    file_path = UPLOADS_DIR / f"{paper_id}.pdf"
    with open(file_path, "wb") as f:
        content = await file.read()
        f.write(content)
    result = process_pdf(str(file_path))
    if not result:
        raise HTTPException(400, "Failed to extract text from PDF")
    result["paper_id"] = paper_id
    result["file_path"] = str(file_path)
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
        "sections": result.get("sections", []),
        "equations": result.get("equations", []),
        "num_chunks": len(chunks),
    }
