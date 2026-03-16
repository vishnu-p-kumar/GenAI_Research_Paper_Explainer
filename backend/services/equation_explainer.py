import re
from services.ollama_service import OllamaService


class EquationExplainer:
    def __init__(self, llm: OllamaService):
        self.llm = llm

    def explain(self, text: str) -> list:
        eq_patterns = [
            r"\$[^$]+\$",
            r"\\\([^)]+\\\)",
            r"\\\[[^\]]+\\\]",
            r"[A-Za-z_][A-Za-z0-9_]*\s*=\s*[^.\n]{5,80}",
            r"\\frac\{[^}]+\}\{[^}]+\}",
            r"\\sum[^.\n]{2,60}",
            r"\\int[^.\n]{2,60}",
        ]
        equations = []
        seen = set()
        for pat in eq_patterns:
            for m in re.finditer(pat, text):
                eq = m.group(0).strip()
                if eq not in seen and len(eq) > 2:
                    seen.add(eq)
                    equations.append(eq)
        equations = equations[:5]
        results = []
        for eq in equations:
            prompt = f"""Explain this equation from a research paper in plain language: what each symbol means, what the equation represents, and its real-world meaning. Be concise.

Equation: {eq}

Explanation:"""
            explanation = self.llm.generate(prompt)
            results.append({
                "equation": eq,
                "explanation": explanation,
                "real_world_meaning": explanation.split(".")[-2] + "." if explanation.count(".") >= 2 else explanation,
            })
        return results
