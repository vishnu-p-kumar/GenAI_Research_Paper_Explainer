import re
from collections import Counter
from services.ollama_service import OllamaService


class AnalyticsGenerator:
    def __init__(self, llm: OllamaService):
        self.llm = llm

    def generate(self, text: str) -> dict:
        words = re.findall(r"\b[a-zA-Z]{4,}\b", text.lower())
        stop = {"this", "that", "with", "from", "have", "were", "been", "their", "would", "could", "should", "there", "which", "these", "those", "when", "what", "about", "other", "into", "more", "some", "only", "over", "such", "than", "then", "them", "they", "will", "your"}
        filtered = [w for w in words if w not in stop]
        keyword_freq = dict(Counter(filtered).most_common(30))
        section_headers = re.findall(r"(?:^|\n)\s*\d+\.\s+([A-Za-z][^\n]{5,60})", text)
        section_importance = {h.strip(): min(10, 5 + i) for i, h in enumerate(section_headers[:15])}
        prompt = f"""Based on this research paper excerpt, list 10 key concepts and assign each an importance score 1-10. Return one line per concept: Concept name (score).

{text[:6000]}"""
        raw = self.llm.generate(prompt)
        concept_dist = {}
        for line in raw.split("\n"):
            if "(" in line and ")" in line:
                name = line.split("(")[0].strip()
                try:
                    score = int(re.search(r"\((\d+)\)", line).group(1))
                except Exception:
                    score = 5
                concept_dist[name[:50]] = score
        return {
            "keyword_frequency": keyword_freq,
            "section_importance": section_importance,
            "concept_distribution": concept_dist,
            "word_count": len(words),
            "unique_words": len(set(filtered)),
        }
