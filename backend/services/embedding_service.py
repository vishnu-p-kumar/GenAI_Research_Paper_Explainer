from config import EMBEDDING_MODEL


class EmbeddingService:
    def __init__(self):
        try:
            from sentence_transformers import SentenceTransformer
            self.model = SentenceTransformer(EMBEDDING_MODEL)
        except Exception:
            self.model = None

    def embed_documents(self, texts: list[str]) -> list[list[float]]:
        if not self.model or not texts:
            return [[0.0] * 384 for _ in texts]
        return self.model.encode(texts, convert_to_numpy=True).tolist()

    def embed_query(self, query: str) -> list[float]:
        if not self.model:
            return [0.0] * 384
        return self.model.encode([query], convert_to_numpy=True)[0].tolist()
