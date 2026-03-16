import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { getSummary } from "../services/api";
import SummaryCard from "../components/SummaryCard";

export default function Summary({ paperId }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!paperId) {
      setError("No paper loaded. Upload or analyze a paper first.");
      return;
    }
    setLoading(true);
    setError("");
    getSummary(paperId)
      .then((r) => setData(r.data))
      .catch((e) => {
        const msg = e.response?.data?.detail || e.message;
        setError(typeof msg === "string" ? msg : msg?.msg || "Request failed. Is the backend running?");
      })
      .finally(() => setLoading(false));
  }, [paperId]);

  if (!paperId) {
    return (
      <div className="glass-card p-8 text-center text-slate-500 dark:text-slate-400">
        No paper loaded. Go to Upload Paper or Analyze URL.
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-4">
        <div className="w-10 h-10 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-slate-500 dark:text-slate-400">Generating summary with Ollama… This may take 1–2 minutes.</p>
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
        Paper Summary
      </motion.h1>
      <div className="space-y-6">
        {data?.short_summary && (
          <SummaryCard title="Short Summary" content={data.short_summary} delay={0} />
        )}
        {data?.detailed_explanation && (
          <SummaryCard title="Detailed Explanation" content={data.detailed_explanation} delay={0.1} />
        )}
        {data?.section_summaries?.length > 0 && (
          <motion.div
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-6"
          >
            <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-3">Section-wise Summary</h3>
            <ul className="space-y-2">
              {data.section_summaries.map((s, i) => (
                <li key={i} className="text-sm text-slate-600 dark:text-slate-400">
                  <span className="font-medium text-slate-700 dark:text-slate-300">{s.title}:</span> {s.summary}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>
    </div>
  );
}
