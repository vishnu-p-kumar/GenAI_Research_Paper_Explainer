import re
from pathlib import Path

try:
    import fitz
except ImportError:
    fitz = None


def process_pdf(file_path: str):
    if fitz is None:
        return None
    path = Path(file_path)
    if not path.exists():
        return None
    doc = fitz.open(path)
    full_text = ""
    sections = []
    equations = []
    title = ""
    abstract = ""
    current_section = None
    for i in range(len(doc)):
        page = doc[i]
        blocks = page.get_text("dict")["blocks"]
        for block in blocks:
            if "lines" not in block:
                continue
            for line in block["lines"]:
                for span in line["spans"]:
                    t = span.get("text", "").strip()
                    if not t:
                        continue
                    full_text += t + " "
                    if not title and len(t) > 10 and len(t) < 200:
                        title = t
                    if "abstract" in t.lower() and not abstract:
                        current_section = "abstract"
                    elif current_section == "abstract" and t and abstract and len(abstract) < 2000:
                        abstract += " " + t
                    elif "abstract" in t.lower():
                        current_section = "abstract"
    doc.close()
    eq_pattern = r"\$[^$]+\$|\\\([^)]+\\\)|\\\[[^\]]+\\\]|\\begin\{equation\}.*?\\end\{equation\}"
    equations = re.findall(eq_pattern, full_text, re.DOTALL)
    if not equations:
        equations = re.findall(r"[A-Za-z]+\s*=\s*[^.\n]+", full_text)
    section_headers = re.findall(r"(?:^|\n)\s*\d+\.\s+[A-Z][^\n]+", full_text)
    sections = [{"title": s.strip(), "content": ""} for s in section_headers[:20]]
    return {
        "full_text": full_text,
        "title": title or path.stem,
        "abstract": abstract or full_text[:1500],
        "sections": sections,
        "equations": equations[:50],
    }
