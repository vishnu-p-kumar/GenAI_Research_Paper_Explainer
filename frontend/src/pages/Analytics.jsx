import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { getAnalytics } from "../services/api";
import AnalyticsCharts from "../components/AnalyticsCharts";

export default function Analytics({ paperId }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!paperId) return;
    setLoading(true);
    setError("");
    getAnalytics(paperId)
      .then((r) => setData(r.data))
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
        <p className="text-sm text-slate-500 dark:text-slate-400">Generating analytics… May take 1–2 min.</p>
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
        className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2"
      >
        Paper Analytics
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-slate-600 dark:text-slate-400 mb-8"
      >
        Word count: {data?.word_count ?? 0} · Unique: {data?.unique_words ?? 0}
      </motion.p>
      <AnalyticsCharts
        keywordFrequency={data?.keyword_frequency ?? {}}
        conceptDistribution={data?.concept_distribution ?? {}}
        sectionImportance={data?.section_importance ?? {}}
      />
    </div>
  );
}
