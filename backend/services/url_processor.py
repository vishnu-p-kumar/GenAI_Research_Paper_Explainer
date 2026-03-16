import re
import uuid
import requests
from urllib.parse import urlparse, urljoin

try:
    from bs4 import BeautifulSoup
except ImportError:
    BeautifulSoup = None

from config import UPLOADS_DIR, PROCESSED_DIR


def process_url(url: str):
    if BeautifulSoup is None:
        return None
    paper_id = str(uuid.uuid4())
    headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; rv:91.0) Gecko/20100101 Firefox/91.0"}
    try:
        r = requests.get(url, headers=headers, timeout=15)
        r.raise_for_status()
    except Exception:
        return None
    soup = BeautifulSoup(r.text, "html.parser")
    for tag in soup(["script", "style", "nav", "footer", "header"]):
        tag.decompose()
    title = ""
    ti = soup.find("title")
    if ti:
        title = ti.get_text(strip=True)
    h1 = soup.find("h1")
    if h1:
        title = title or h1.get_text(strip=True)
    abstract = ""
    for elem in soup.find_all(["p", "div", "section"]):
        text = elem.get_text(strip=True)
        if "abstract" in text.lower()[:50]:
            abstract = text
            break
        if "abstract" in elem.get("class", []) or elem.get("id") == "abstract":
            abstract = elem.get_text(strip=True)
            break
    authors = []
    for a in soup.find_all(["span", "meta"], attrs={"itemprop": "author"}):
        t = a.get_text(strip=True) or a.get("content", "")
        if t:
            authors.append(t)
    body = soup.find("body") or soup
    main = body.find("main") or body.find("article") or body.find("div", class_=re.compile(r"content|main|paper", re.I)) or body
    full_text = main.get_text(separator=" ", strip=True) if main else body.get_text(separator=" ", strip=True)
    if not full_text or len(full_text) < 200:
        full_text = soup.get_text(separator=" ", strip=True)
    pdf_link = None
    for a in soup.find_all("a", href=True):
        h = a["href"]
        if "pdf" in h.lower() or h.endswith(".pdf"):
            pdf_link = h if h.startswith("http") else urljoin(url, h)
            break
    if pdf_link:
        try:
            pdf_r = requests.get(pdf_link, headers=headers, timeout=15, stream=True)
            if pdf_r.status_code == 200:
                pdf_path = UPLOADS_DIR / f"{paper_id}.pdf"
                with open(pdf_path, "wb") as f:
                    for chunk in pdf_r.iter_content(8192):
                        f.write(chunk)
                try:
                    import fitz
                    doc = fitz.open(str(pdf_path))
                    full_text = ""
                    for i in range(len(doc)):
                        full_text += doc[i].get_text()
                    doc.close()
                except Exception:
                    pass
        except Exception:
            pass
    section_headers = re.findall(r"\d+\.\s+[A-Z][^\n]{5,80}", full_text)
    sections = [{"title": s.strip(), "content": ""} for s in section_headers[:20]]
    return {
        "paper_id": paper_id,
        "full_text": full_text[:500000],
        "title": title or "Untitled",
        "abstract": abstract or full_text[:1500],
        "authors": authors,
        "sections": sections,
        "url": url,
    }
