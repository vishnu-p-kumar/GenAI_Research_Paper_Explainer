import { motion } from "framer-motion";

export default function Navbar({ paperId, dark, onToggleTheme }) {
  return (
    <motion.header
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="h-14 border-b border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl flex items-center px-6"
    >
      <h2 className="font-semibold text-slate-700 dark:text-slate-300">
        GenAI Research Paper Explainer
      </h2>
      <div className="ml-auto flex items-center gap-4">
        {paperId && (
          <span className="text-xs px-3 py-1 rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400">
            Paper loaded
          </span>
        )}
      </div>
    </motion.header>
  );
}
