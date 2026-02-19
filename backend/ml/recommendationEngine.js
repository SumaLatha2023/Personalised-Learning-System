const db = require("../db");

function getStudentRecommendation(userId, callback) {
  // Get total score from quiz_attempts
  db.get(
    "SELECT SUM(score) AS total_score FROM quiz_attempts WHERE user_id = ?",
    [userId],
    (err, row) => {
      if (err) return callback(err);

      const total_score = row?.total_score || 0;

      // Determine current level and recommended topic based on total_score
      let current_level = "";
      let recommended_topic = "";
      let difficulty_adjustment = "";

      if (total_score >= 200) {
        current_level = "Advanced";
        recommended_topic = "Neural Networks Basics";
        difficulty_adjustment = "Increase";
      } else if (total_score >= 50) {
        current_level = "Intermediate";
        recommended_topic = "Machine Learning Basics";
        difficulty_adjustment = "Maintain";
      } else {
        current_level = "Beginner";
        recommended_topic = "Basics of Programming";
        difficulty_adjustment = "Decrease";
      }

      callback(null, {
        studentId: userId,
        total_score,
        current_level,
        recommended_topic,
        difficulty_adjustment,
      });
    }
  );
}

module.exports = { getStudentRecommendation };
