import pickle
from pathlib import Path

try:
    import faiss
    import numpy as np
except ImportError:
    faiss = None
    np = None


class VectorStore:
    def __init__(self):
        self.index = None
        self.documents = []

    def create_index(self, embeddings: list[list[float]], documents: list[str]):
        self.documents = documents
        if faiss is not None and np is not None and embeddings:
            dim = len(embeddings[0])
            self.index = faiss.IndexFlatL2(dim)
            self.index.add(np.array(embeddings, dtype="float32"))
        else:
            self.index = None

    def search(self, query_embedding: list[float], top_k: int = 5) -> list[str]:
        if self.index is None or not self.documents:
            return self.documents[:top_k]
        if faiss is None or np is None:
            return self.documents[:top_k]
        D, I = self.index.search(np.array([query_embedding], dtype="float32"), min(top_k, len(self.documents)))
        return [self.documents[i] for i in I[0] if 0 <= i < len(self.documents)]
