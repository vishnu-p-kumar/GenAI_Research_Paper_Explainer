import { motion } from "framer-motion";

export default function SummaryCard({ title, content, delay = 0 }) {
  return (
    <motion.div
      initial={{ y: 10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay }}
      className="glass-card p-6"
    >
      <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-3">{title}</h3>
      <p className="text-sm text-slate-600 dark:text-slate-400 whitespace-pre-wrap leading-relaxed">
        {content}
      </p>
    </motion.div>
  );
}
