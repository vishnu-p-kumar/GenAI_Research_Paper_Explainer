from fastapi import APIRouter, HTTPException, Query
from pathlib import Path

from config import PROCESSED_DIR
from services.ollama_service import OllamaService
from services.summarizer import Summarizer
from services.concept_extractor import ConceptExtractor
from services.equation_explainer import EquationExplainer
from services.analytics_generator import AnalyticsGenerator
from services.quiz_generator import QuizGenerator
from routers.pdf_routes import get_vector_store

router = APIRouter()
_ollama = None
_summarizer = None
_concept_extractor = None
_equation_explainer = None
_analytics = None
_quiz_gen = None


def get_ollama():
    global _ollama
    if _ollama is None:
        _ollama = OllamaService()
    return _ollama


def get_summarizer():
    global _summarizer
    if _summarizer is None:
        _summarizer = Summarizer(get_ollama())
    return _summarizer


def get_concept_extractor():
    global _concept_extractor
    if _concept_extractor is None:
        _concept_extractor = ConceptExtractor(get_ollama())
    return _concept_extractor


def get_equation_explainer():
    global _equation_explainer
    if _equation_explainer is None:
        _equation_explainer = EquationExplainer(get_ollama())
    return _equation_explainer


def get_analytics_generator():
    global _analytics
    if _analytics is None:
        _analytics = AnalyticsGenerator(get_ollama())
    return _analytics


def get_quiz_generator():
    global _quiz_gen
    if _quiz_gen is None:
        _quiz_gen = QuizGenerator(get_ollama())
    return _quiz_gen


def load_text(paper_id: str) -> str:
    p = PROCESSED_DIR / f"{paper_id}.txt"
    if not p.exists():
        raise HTTPException(404, "Paper not found. Upload or analyze URL first.")
    return p.read_text(encoding="utf-8")


@router.get("/summary")
def get_summary(paper_id: str = Query(...)):
    text = load_text(paper_id)
    summary = get_summarizer().summarize(text)
    return summary


@router.get("/concepts")
def get_concepts(paper_id: str = Query(...)):
    text = load_text(paper_id)
    concepts = get_concept_extractor().extract(text)
    return concepts


@router.get("/equations")
def get_equations(paper_id: str = Query(...)):
    text = load_text(paper_id)
    equations = get_equation_explainer().explain(text)
    return equations


@router.get("/analytics")
def get_analytics(paper_id: str = Query(...)):
    text = load_text(paper_id)
    analytics = get_analytics_generator().generate(text)
    return analytics


@router.get("/quiz")
def get_quiz(paper_id: str = Query(...)):
    text = load_text(paper_id)
    quiz = get_quiz_generator().generate(text)
    return quiz
