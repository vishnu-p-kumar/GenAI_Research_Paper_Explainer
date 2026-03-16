import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
  timeout: 120000,
});

export const uploadPaper = (file) => {
  const form = new FormData();
  form.append("file", file);
  return api.post("/upload-paper", form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
};

export const analyzeUrl = (url) => api.post("/analyze-url", { url });

export const getSummary = (paperId) => api.get("/summary", { params: { paper_id: paperId } });
export const getConcepts = (paperId) => api.get("/concepts", { params: { paper_id: paperId } });
export const getEquations = (paperId) => api.get("/equations", { params: { paper_id: paperId } });
export const getAnalytics = (paperId) => api.get("/analytics", { params: { paper_id: paperId } });
export const getQuiz = (paperId) => api.get("/quiz", { params: { paper_id: paperId } });

export const chat = (paperId, message) =>
  api.post("/chat", { paper_id: paperId, message });

export default api;
