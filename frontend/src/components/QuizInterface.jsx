import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X } from "lucide-react";

export default function QuizInterface({ questions = [], onComplete }) {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);

  const q = questions[current];
  const total = questions.length;

  const submitAnswer = (value) => {
    const newAnswers = { ...answers, [current]: value };
    setAnswers(newAnswers);
    if (current < total - 1) {
      setCurrent((c) => c + 1);
    } else {
      let correct = 0;
      questions.forEach((qu, i) => {
        if (qu.type === "multiple_choice" && newAnswers[i] === qu.correct) correct++;
      });
      setScore(correct);
      setShowResult(true);
      onComplete?.({ score: correct, total: questions.filter((qu) => qu.type === "multiple_choice").length });
    }
  };

  if (!questions.length) {
    return (
      <div className="glass-card p-8 text-center text-slate-500 dark:text-slate-400">
        No quiz questions. Load a paper and fetch quiz first.
      </div>
    );
  }

  if (showResult) {
    const mcTotal = questions.filter((qu) => qu.type === "multiple_choice").length;
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card p-8 text-center"
      >
        <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200">Quiz Complete</h3>
        <p className="mt-4 text-4xl font-bold text-violet-500">
          {score} / {mcTotal}
        </p>
        <p className="text-slate-500 dark:text-slate-400 mt-2">
          Multiple choice correct
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      key={current}
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      className="glass-card p-6"
    >
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
        Question {current + 1} of {total}
      </p>
      <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-4">{q.question}</h3>
      {q.type === "multiple_choice" && q.options?.length ? (
        <div className="space-y-2">
          {q.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => submitAnswer(i)}
              className="w-full text-left px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 hover:bg-violet-500/10 hover:border-violet-500/50 transition-colors text-sm"
            >
              {String.fromCharCode(65 + i)}. {opt}
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          <textarea
            className="w-full rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 p-3 text-sm min-h-[80px]"
            placeholder="Type your answer..."
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && submitAnswer(e.target.value)}
          />
          <button
            onClick={() => submitAnswer(null)}
            className="px-4 py-2 rounded-xl bg-violet-500 text-white text-sm font-medium"
          >
            Next
          </button>
        </div>
      )}
    </motion.div>
  );
}
