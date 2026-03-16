import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { analyzeUrl } from "../services/api";

export default function URLAnalyzer({ onPaperSelect }) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!url.trim()) return;
    setError("");
    setLoading(true);
    try {
      const { data } = await analyzeUrl(url.trim());
      onPaperSelect(data.paper_id);
      navigate("/summary");
    } catch (e) {
      setError(e.response?.data?.detail || e.message || "Analysis failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2"
      >
        Analyze URL
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-slate-600 dark:text-slate-400 mb-8"
      >
        Paste a link to a research paper (arXiv, IEEE, ACM, Springer, ScienceDirect).
      </motion.p>
      <motion.form
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        onSubmit={handleSubmit}
        className="glass-card p-6 max-w-2xl"
      >
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://arxiv.org/abs/..."
          className="w-full rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 px-4 py-3 text-sm focus:ring-2 focus:ring-violet-500"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !url.trim()}
          className="mt-4 px-6 py-2.5 rounded-xl bg-violet-500 text-white font-medium text-sm hover:bg-violet-600 disabled:opacity-50"
        >
          {loading ? "Analyzing..." : "Analyze"}
        </button>
        {error && <p className="mt-3 text-sm text-red-500">{error}</p>}
      </motion.form>
    </div>
  );
}
