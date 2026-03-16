import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { getEquations } from "../services/api";
import EquationCard from "../components/EquationCard";

export default function Equations({ paperId }) {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!paperId) return;
    setLoading(true);
    setError("");
    getEquations(paperId)
      .then((r) => setList(Array.isArray(r.data) ? r.data : []))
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
        <p className="text-sm text-slate-500 dark:text-slate-400">Explaining equations… May take 1–2 min.</p>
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
        Equation Explainer
      </motion.h1>
      <div className="space-y-6">
        {list.length === 0 ? (
          <div className="glass-card p-8 text-center text-slate-500 dark:text-slate-400">
            No equations detected or explained.
          </div>
        ) : (
          list.map((item, i) => (
            <EquationCard
              key={i}
              equation={item.equation}
              explanation={item.explanation}
              realWorldMeaning={item.real_world_meaning}
              index={i}
            />
          ))
        )}
      </div>
    </div>
  );
}
