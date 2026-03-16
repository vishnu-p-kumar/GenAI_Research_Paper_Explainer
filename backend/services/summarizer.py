from services.ollama_service import OllamaService


class Summarizer:
    def __init__(self, llm: OllamaService):
        self.llm = llm

    def summarize(self, text: str) -> dict:
        # Small excerpt so Ollama responds before timeout (use fast model e.g. llama3.2:3b)
        truncated = text[:3500]
        prompt = f"""Based on this research paper excerpt, reply with exactly three parts separated by the line "---SECTION---":
1) SHORT: A 3-5 sentence summary.
2) DETAILED: A detailed explanation (main contribution, methodology, results, significance) in clear paragraphs.
3) SECTIONS: List main sections as "Section name: one-sentence summary" (one per line).

Paper excerpt:
{truncated}"""
        raw = self.llm.generate(prompt, max_chars=4500)
        short = ""
        detailed = ""
        sections = []
        if "---SECTION---" in raw:
            parts = raw.split("---SECTION---", 2)
            short = (parts[0].replace("SHORT:", "").strip() if len(parts) > 0 else "") or raw[:800]
            detailed = (parts[1].replace("DETAILED:", "").strip() if len(parts) > 1 else "") or ""
            section_text = parts[2].replace("SECTIONS:", "").strip() if len(parts) > 2 else ""
            sections = [{"title": s.split(":")[0].strip(), "summary": s.split(":", 1)[-1].strip()} for s in section_text.split("\n") if ":" in s][:15]
        else:
            short = raw[:1500] if raw else "[No summary generated.]"
            detailed = raw[1500:4000] if len(raw) > 1500 else ""
        return {
            "short_summary": short or "[Summary not generated. Ensure Ollama is running: ollama pull llama3]",
            "detailed_explanation": detailed or short,
            "section_summaries": sections,
        }
