import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import UploadPaper from "./pages/UploadPaper";
import URLAnalyzer from "./pages/URLAnalyzer";
import Summary from "./pages/Summary";
import Concepts from "./pages/Concepts";
import Equations from "./pages/Equations";
import Analytics from "./pages/Analytics";
import Chat from "./pages/Chat";
import Quiz from "./pages/Quiz";

function App() {
  const [paperId, setPaperId] = useState(() => localStorage.getItem("paperId") || "");
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  const onPaperSelect = (id) => {
    setPaperId(id);
    localStorage.setItem("paperId", id);
  };

  const toggleTheme = () => {
    setDark((d) => !d);
    document.documentElement.classList.toggle("dark", !dark);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex">
      <Sidebar paperId={paperId} dark={dark} onToggleTheme={toggleTheme} />
      <main className="flex-1 flex flex-col overflow-hidden">
        <Navbar paperId={paperId} dark={dark} onToggleTheme={toggleTheme} />
        <div className="flex-1 overflow-auto p-6">
          <Routes>
            <Route path="/" element={<Dashboard paperId={paperId} onPaperSelect={onPaperSelect} />} />
            <Route path="/upload" element={<UploadPaper onPaperSelect={onPaperSelect} />} />
            <Route path="/url" element={<URLAnalyzer onPaperSelect={onPaperSelect} />} />
            <Route path="/summary" element={<Summary paperId={paperId} />} />
            <Route path="/concepts" element={<Concepts paperId={paperId} />} />
            <Route path="/equations" element={<Equations paperId={paperId} />} />
            <Route path="/analytics" element={<Analytics paperId={paperId} />} />
            <Route path="/chat" element={<Chat paperId={paperId} />} />
            <Route path="/quiz" element={<Quiz paperId={paperId} />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default App;
