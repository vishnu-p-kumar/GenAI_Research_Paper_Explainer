from config import GOOGLE_GEMINI_API_KEY, GEMINI_MODEL

try:
    import google.generativeai as genai
    if GOOGLE_GEMINI_API_KEY:
        genai.configure(api_key=GOOGLE_GEMINI_API_KEY)
    _genai = genai
except Exception:
    _genai = None

class GeminiService:
    def __init__(self):
        self.model = None
        if _genai and GOOGLE_GEMINI_API_KEY:
            try:
                self.model = _genai.GenerativeModel(GEMINI_MODEL)
            except Exception:
                pass

    def generate(self, prompt: str, system: str = "") -> str:
        if not self.model:
            return "[Gemini not configured. Set GOOGLE_GEMINI_API_KEY.]"
        try:
            full = (system + "\n\n" + prompt) if system else prompt
            response = self.model.generate_content(full[:30000])
            return response.text if response and response.text else ""
        except Exception as e:
            return f"[Gemini error: {e}]"
