import json
import re
from services.ollama_service import OllamaService


class QuizGenerator:
    def __init__(self, llm: OllamaService):
        self.llm = llm

    def generate(self, text: str) -> dict:
        truncated = text[:6000]
        prompt = f"""Generate a quiz based on this research paper. Return a JSON object with key "questions" containing an array of objects. Each object must have:
- "question": string
- "options": array of 4 strings (for multiple choice)
- "correct": number (index 0-3 of correct option)
- "type": "multiple_choice" or "short_answer"
For short_answer, use "options": [] and "correct": null.

Return only valid JSON, no markdown.

{truncated}"""
        raw = self.llm.generate(prompt)
        questions = []
        try:
            json_match = re.search(r"\{[\s\S]*\}", raw)
            if json_match:
                data = json.loads(json_match.group())
                questions = data.get("questions", [])
        except Exception:
            pass
        if not questions:
            questions = [
                {"question": "What is the main contribution of this paper?", "options": ["A", "B", "C", "D"], "correct": 0, "type": "multiple_choice"},
                {"question": "Describe the methodology in one sentence.", "options": [], "correct": None, "type": "short_answer"},
            ]
        return {"questions": questions[:15]}
