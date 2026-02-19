const express = require("express");
const router = express.Router();
const db = require("../db");
const questions = require("../data/questions");

// Get quiz questions by topic
router.get("/questions/:topic", (req, res) => {
  const topic = req.params.topic;
  const quizQuestions = questions[topic];

  if (!quizQuestions) {
    return res.status(404).json({ error: "Topic not found" });
  }

  res.json(quizQuestions);
});

// Submit quiz attempt
router.post("/submit", (req, res) => {
  const { user_id, topic, answers, difficulty } = req.body;
  const quizQuestions = questions[topic];

  if (!quizQuestions) {
    return res.status(400).json({ error: "Invalid topic selected" });
  }

  let score = 0;
  quizQuestions.forEach((q, index) => {
    // Make sure answer exists before comparing
    if (answers[index] !== undefined && answers[index] === q.answer) {
      score += 50; // each question = 50 points
    }
  });

  db.run(
    `INSERT INTO quiz_attempts (user_id, topic, score, difficulty)
     VALUES (?, ?, ?, ?)`,
    [user_id, topic, score, difficulty],
    function (err) {
      if (err) return res.status(500).json({ error: "Quiz submission failed" });

      res.json({ message: "Quiz submitted successfully", score });
    }
  );
});

module.exports = router;
