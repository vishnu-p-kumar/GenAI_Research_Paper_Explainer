import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { getQuiz } from "../services/api";
import QuizInterface from "../components/QuizInterface";

export default function Quiz({ paperId }) {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!paperId) return;
    setLoading(true);
    setError("");
    getQuiz(paperId)
      .then((r) => setQuestions(r.data?.questions ?? []))
      .catch((e) => setError(e.response?.data?.detail || e.message))
      .finally(() => setLoading(false));
  }, [paperId]);

  if (!paperId) {
    return (
      <div className="glass-card p-8 text-center text-slate-500 dark:text-slate-400">
        No paper loaded. Upload or analyze a paper first.
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-4">
        <div className="w-10 h-10 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-slate-500 dark:text-slate-400">Generating quiz… May take 1–2 min.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="glass-card p-8 text-center text-red-500 dark:text-red-400">
        {error}
      </div>
    );
  }

  return (
    <div>
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-8"
      >
        AI Quiz
      </motion.h1>
      <QuizInterface questions={questions} />
    </div>
  );
}
