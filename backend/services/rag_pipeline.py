from services.embedding_service import EmbeddingService


class RAGPipeline:
    def __init__(self):
        self.embedding_service = EmbeddingService()

    def retrieve(self, vector_store, query: str, top_k: int = 5) -> list[str]:
        q_emb = self.embedding_service.embed_query(query)
        return vector_store.search(q_emb, top_k=top_k)
