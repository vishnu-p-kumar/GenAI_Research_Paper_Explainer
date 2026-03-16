import re
from pathlib import Path


def safe_filename(name: str) -> str:
    return re.sub(r"[^\w\-.]", "_", name)[:200]


def truncate(text: str, max_len: int = 500) -> str:
    if len(text) <= max_len:
        return text
    return text[: max_len - 3] + "..."
