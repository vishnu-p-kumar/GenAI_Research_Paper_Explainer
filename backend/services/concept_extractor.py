import json
import re
from services.ollama_service import OllamaService


class ConceptExtractor:
    def __init__(self, llm: OllamaService):
        self.llm = llm

    def extract(self, text: str) -> dict:
        truncated = text[:6000]
        prompt = f"""Extract the key concepts from this research paper. For each concept provide:
1. concept name
2. importance score from 1-10
3. brief definition (one line)

Return as a JSON array of objects with keys: name, importance, definition. No other text.

{truncated}"""
        raw = self.llm.generate(prompt)
        concepts = []
        try:
            json_match = re.search(r"\[[\s\S]*\]", raw)
            if json_match:
                concepts = json.loads(json_match.group())
        except Exception:
            for line in raw.split("\n"):
                if "name" in line.lower() or "-" in line or line.strip().startswith("•"):
                    concepts.append({"name": line.strip().strip("•- ")[:80], "importance": 5, "definition": ""})
        if not concepts and raw:
            concepts = [{"name": c.strip(), "importance": 5, "definition": ""} for c in raw.split("\n")[:20] if len(c.strip()) > 3]
        edges = []
        for i, c in enumerate(concepts[:15]):
            if isinstance(c, dict):
                name = c.get("name", str(c))[:50]
                for j in range(i + 1, min(i + 3, len(concepts))):
                    if isinstance(concepts[j], dict):
                        edges.append({"source": name, "target": concepts[j].get("name", str(concepts[j]))[:50]})
        return {"concepts": concepts[:25], "edges": edges[:30]}
