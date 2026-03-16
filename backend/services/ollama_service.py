import requests
from config import OLLAMA_BASE_URL, OLLAMA_MODEL


class OllamaService:
    def __init__(self):
        self.base_url = OLLAMA_BASE_URL
        self.model = OLLAMA_MODEL

    def generate(self, prompt: str, max_chars: int = 12000) -> str:
        """Synchronous generate for summaries, concepts, quiz, etc. Keeps prompt small for faster response."""
        try:
            r = requests.post(
                f"{self.base_url}/api/generate",
                json={"model": self.model, "prompt": prompt[:max_chars], "stream": False},
                timeout=180,
            )
            if r.status_code == 200:
                return r.json().get("response", "[No response from Ollama]")
            return f"[Ollama error: {r.status_code}]"
        except requests.exceptions.Timeout:
            return "[Ollama timeout. Use a faster model: ollama pull llama3.2:3b then set OLLAMA_MODEL=llama3.2:3b in backend/.env]"
        except Exception as e:
            return f"[Ollama error: {e}. Is Ollama running? Run: ollama serve && ollama pull llama3]"

    async def chat(self, user_message: str, context: str = "") -> str:
        prompt = f"""Use the following context from a research paper to answer the question. If the context does not contain the answer, say so.

Context:
{context[:8000]}

Question: {user_message}

Answer:"""
        return self.generate(prompt)
