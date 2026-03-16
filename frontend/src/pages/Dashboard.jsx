import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Upload, Link as LinkIcon, FileText, Lightbulb, Sigma, BarChart3, MessageCircle, HelpCircle } from "lucide-react";

const cards = [
  { to: "/upload", icon: Upload, label: "Upload Paper", desc: "Upload a PDF" },
  { to: "/url", icon: LinkIcon, label: "Analyze URL", desc: "arXiv, IEEE, ACM..." },
  { to: "/summary", icon: FileText, label: "Paper Summary", desc: "AI summary" },
  { to: "/concepts", icon: Lightbulb, label: "Key Concepts", desc: "Concepts & graph" },
  { to: "/equations", icon: Sigma, label: "Equations", desc: "Equation explainer" },
  { to: "/analytics", icon: BarChart3, label: "Analytics", desc: "Charts & stats" },
  { to: "/chat", icon: MessageCircle, label: "Chat", desc: "RAG + Ollama" },
  { to: "/quiz", icon: HelpCircle, label: "AI Quiz", desc: "Test understanding" },
];

export default function Dashboard({ paperId, onPaperSelect }) {
  return (
    <div>
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2"
      >
        Dashboard
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-slate-600 dark:text-slate-400 mb-8"
      >
        {paperId ? "Paper loaded. Use the sections below to explore." : "Upload a paper or analyze a URL to get started."}
      </motion.p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map(({ to, icon: Icon, label, desc }, i) => (
          <motion.div
            key={to}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * i }}
          >
            <Link
              to={to}
              className="block glass-card p-6 hover:ring-2 hover:ring-violet-500/30 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center mb-3">
                <Icon className="w-6 h-6 text-violet-500" />
              </div>
              <h3 className="font-semibold text-slate-800 dark:text-slate-200">{label}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{desc}</p>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
