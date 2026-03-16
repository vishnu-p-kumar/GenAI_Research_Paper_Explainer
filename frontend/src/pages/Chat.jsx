import { motion } from "framer-motion";
import ChatInterface from "../components/ChatInterface";
import { chat } from "../services/api";

export default function Chat({ paperId }) {
  if (!paperId) {
    return (
      <div className="glass-card p-8 text-center text-slate-500 dark:text-slate-400">
        No paper loaded. Upload or analyze a paper first to chat with RAG + Ollama.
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
        Chat with Paper
      </motion.h1>
      <ChatInterface paperId={paperId} onSend={chat} />
    </div>
  );
}
