const express = require("express");
const router = express.Router();
const db = require("../db");
const { getStudentRecommendation } = require("../ml/recommendationEngine");

// GET /api/recommendation/:user_id
router.get("/:user_id", (req, res) => {
  const user_id = req.params.user_id;

  getStudentRecommendation(user_id, (err, recommendation) => {
    if (err) {
      console.error("Recommendation error:", err);
      return res.status(500).json({ error: "Failed to generate recommendation" });
    }

    // Save recommendation history (optional)
    db.run(
      `INSERT INTO recommendations (user_id, recommended_topic, difficulty_adjustment)
       VALUES (?, ?, ?)`,
      [user_id, recommendation.recommended_topic, recommendation.difficulty_adjustment],
      (dbErr) => {
        if (dbErr) console.error("Failed to save recommendation:", dbErr);
      }
    );

    // Return recommendation to frontend
    res.json(recommendation);
  });
});

module.exports = router;
