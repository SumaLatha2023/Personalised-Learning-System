import axios from "axios";

export const API = axios.create({
  baseURL: "http://localhost:5000"
});

// Quiz APIs
export const submitQuiz = (data) =>
  API.post("/api/quiz/submit", data);

export const getRecommendation = (userId) =>
  API.get(`/api/recommendation/${userId}`);
