import { motion } from "framer-motion";

export default function EquationCard({ equation, explanation, realWorldMeaning, index }) {
  return (
    <motion.div
      initial={{ y: 10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: index * 0.05 }}
      className="glass-card p-6"
    >
      <div className="font-mono text-sm bg-slate-100 dark:bg-slate-800 rounded-lg p-4 mb-3 overflow-x-auto">
        {equation}
      </div>
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">{explanation}</p>
      {realWorldMeaning && (
        <p className="text-xs text-violet-600 dark:text-violet-400 border-l-2 border-violet-500 pl-3">
          {realWorldMeaning}
        </p>
      )}
    </motion.div>
  );
}
