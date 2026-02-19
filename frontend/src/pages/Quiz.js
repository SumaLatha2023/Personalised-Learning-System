import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { submitQuiz as submitQuizAPI } from "../services/api";
import axios from "axios";

export default function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  const topic = location.state?.topic;
  const userId = "U55"; // Replace with dynamic login if needed

  useEffect(() => {
    if (!topic) return;

    axios
      .get(`http://localhost:5000/api/quiz/questions/${topic}`)
      .then((res) => {
        setQuestions(res.data);
        setAnswers(new Array(res.data.length).fill(null));
      })
      .catch((err) => console.error("Failed to load quiz:", err));
  }, [topic]);

  const handleAnswerChange = (qIndex, optionIndex) => {
    const newAnswers = [...answers];
    newAnswers[qIndex] = optionIndex;
    setAnswers(newAnswers);
  };

  const handleSubmit = async () => {
    if (answers.includes(null)) {
      alert("Please answer all questions before submitting!");
      return;
    }

    try {
      const res = await submitQuizAPI({
        user_id: userId,
        topic,
        answers,
        difficulty: "Medium",
      });
      alert(`Quiz submitted! Your score: ${res.data.score}`);
      navigate("/dashboard");
    } catch (err) {
      console.error("Quiz submission failed:", err);
      alert("Failed to submit quiz");
    }
  };

  if (!topic) return <p>No topic selected!</p>;

  return (
    <div style={{ padding: "2rem" }}>
      <h2>{topic} Quiz</h2>
      {questions.map((q, qi) => (
        <div key={qi} style={{ marginBottom: "1rem" }}>
          <p>
            {qi + 1}. {q.question}
          </p>
          {q.options.map((opt, oi) => (
            <div key={oi}>
              <input
                type="radio"
                name={`q${qi}`}
                checked={answers[qi] === oi}
                onChange={() => handleAnswerChange(qi, oi)}
              />
              <label style={{ marginLeft: "0.5rem" }}>{opt}</label>
            </div>
          ))}
        </div>
      ))}
      <button onClick={handleSubmit} style={{ marginTop: "1rem" }}>
        Submit Quiz
      </button>
    </div>
  );
}


