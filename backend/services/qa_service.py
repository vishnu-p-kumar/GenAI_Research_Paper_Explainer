from services.rag_pipeline import RAGPipeline
from services.ollama_service import OllamaService


class QAService:
    def __init__(self):
        self.rag = RAGPipeline()
        self.ollama = OllamaService()

    async def answer(self, vector_store, question: str, top_k: int = 5) -> str:
        chunks = self.rag.retrieve(vector_store, question, top_k=top_k)
        context = "\n\n".join(chunks)
        return await self.ollama.chat(question, context)
