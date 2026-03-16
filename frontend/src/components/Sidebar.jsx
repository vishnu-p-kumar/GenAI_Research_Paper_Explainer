import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Upload,
  Link,
  FileText,
  Lightbulb,
  Sigma,
  BarChart3,
  MessageCircle,
  HelpCircle,
  Moon,
  Sun,
} from "lucide-react";

const links = [
  { to: "/", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/upload", icon: Upload, label: "Upload Paper" },
  { to: "/url", icon: Link, label: "Analyze URL" },
  { to: "/summary", icon: FileText, label: "Paper Summary" },
  { to: "/concepts", icon: Lightbulb, label: "Key Concepts" },
  { to: "/equations", icon: Sigma, label: "Equation Explainer" },
  { to: "/analytics", icon: BarChart3, label: "Paper Analytics" },
  { to: "/chat", icon: MessageCircle, label: "Chat with Paper" },
  { to: "/quiz", icon: HelpCircle, label: "AI Quiz" },
];

export default function Sidebar({ paperId, dark, onToggleTheme }) {
  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="w-64 border-r border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl flex flex-col"
    >
      <div className="p-4 border-b border-slate-200 dark:border-slate-800">
        <h1 className="font-bold text-lg text-slate-800 dark:text-slate-100">
          GenAI Explainer
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          Research Paper Assistant
        </p>
      </div>
      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto scrollbar-thin">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                isActive
                  ? "bg-violet-500/15 text-violet-600 dark:text-violet-400"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`
            }
          >
            <Icon className="w-5 h-5 shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="p-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <span className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[120px]" title={paperId}>
          {paperId ? `Paper: ${paperId.slice(0, 8)}...` : "No paper"}
        </span>
        <button
          onClick={onToggleTheme}
          className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400"
          aria-label="Toggle theme"
        >
          {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>
    </motion.aside>
  );
}
