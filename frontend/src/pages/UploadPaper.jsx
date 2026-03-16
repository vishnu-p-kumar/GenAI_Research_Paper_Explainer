import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import UploadCard from "../components/UploadCard";
import { uploadPaper } from "../services/api";

export default function UploadPaper({ onPaperSelect }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleFile = async (file) => {
    if (!file?.name?.toLowerCase().endsWith(".pdf")) {
      setError("Please select a PDF file.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const { data } = await uploadPaper(file);
      onPaperSelect(data.paper_id);
      navigate("/summary");
    } catch (e) {
      setError(e.response?.data?.detail || e.message || "Upload failed");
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
        Upload Paper
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-slate-600 dark:text-slate-400 mb-8"
      >
        Upload a research paper PDF. Text will be extracted and indexed for RAG.
      </motion.p>
      <UploadCard onSelect={handleFile} loading={loading} error={error} />
    </div>
  );
}
