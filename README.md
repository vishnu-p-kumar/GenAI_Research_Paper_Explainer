# GenAI Research Paper Explainer

## Backend

```bash
cd backend
pip install -r requirements.txt
set GOOGLE_GEMINI_API_KEY=your_key
uvicorn app:app --reload
```

## Frontend

```bash
cd frontend
npm install
npm run dev
```

## Optional

- **Ollama** (Chat with Paper): Install and run Ollama, pull `llama3` or `mistral`.
- **Replicate** (Diagrams): Set `REPLICATE_API_TOKEN` for AI-generated diagrams.
