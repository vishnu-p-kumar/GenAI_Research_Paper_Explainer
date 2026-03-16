import { motion } from "framer-motion";

export default function ConceptGraph({ concepts = [], edges = [] }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="glass-card p-6 overflow-auto"
    >
      <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-4">Concept Graph</h3>
      <div className="flex flex-wrap gap-3">
        {concepts.slice(0, 24).map((c, i) => (
          <motion.span
            key={i}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: i * 0.03 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-500/10 dark:bg-violet-500/20 text-violet-700 dark:text-violet-300 text-sm font-medium"
          >
            {typeof c === "object" ? c.name : c}
            {typeof c === "object" && c.importance != null && (
              <span className="text-xs opacity-75">({c.importance})</span>
            )}
          </motion.span>
        ))}
      </div>
      {edges.length > 0 && (
        <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Relationships</p>
          <div className="flex flex-wrap gap-2">
            {edges.slice(0, 15).map((e, i) => (
              <span
                key={i}
                className="text-xs px-2 py-1 rounded bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
              >
                {e.source} → {e.target}
              </span>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
