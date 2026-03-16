import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { getConcepts } from "../services/api";
import ConceptGraph from "../components/ConceptGraph";

export default function Concepts({ paperId }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!paperId) return;
    setLoading(true);
    setError("");
    getConcepts(paperId)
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
        <p className="text-sm text-slate-500 dark:text-slate-400">Extracting concepts… May take 1–2 min.</p>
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
        Key Concepts
      </motion.h1>
      <ConceptGraph
        concepts={data?.concepts ?? []}
        edges={data?.edges ?? []}
      />
    </div>
  );
}
