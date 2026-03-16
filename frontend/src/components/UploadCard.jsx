import { motion } from "framer-motion";
import { Upload, FileText } from "lucide-react";

export default function UploadCard({ onSelect, loading, error }) {
  return (
    <motion.div
      initial={{ scale: 0.98, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="glass-card p-8 border-2 border-dashed border-slate-200 dark:border-slate-600 rounded-2xl hover:border-violet-400 dark:hover:border-violet-500 transition-colors cursor-pointer"
    >
      <input
        type="file"
        accept=".pdf"
        className="hidden"
        id="pdf-upload"
        onChange={(e) => e.target.files[0] && onSelect?.(e.target.files[0])}
      />
      <label htmlFor="pdf-upload" className="cursor-pointer flex flex-col items-center gap-4 block">
        <div className="w-16 h-16 rounded-2xl bg-violet-500/10 flex items-center justify-center">
          {loading ? (
            <div className="w-8 h-8 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
          ) : (
            <Upload className="w-8 h-8 text-violet-500" />
          )}
        </div>
        <div className="text-center">
          <p className="font-medium text-slate-700 dark:text-slate-300">Upload PDF</p>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Drag & drop or click to select research paper
          </p>
        </div>
        {error && (
          <p className="text-sm text-red-500 dark:text-red-400">{error}</p>
        )}
      </label>
    </motion.div>
  );
}
