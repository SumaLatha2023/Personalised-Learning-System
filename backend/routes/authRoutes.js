const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/login", (req, res) => {
  const { studentId, password } = req.body;

  db.get(
    "SELECT * FROM users WHERE id = ? AND password = ?",
    [studentId, password],
    (err, user) => {
      if (err) {
        return res.status(500).json({ message: "DB error" });
      }

      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      res.json({
        studentId: user.id,
        name: user.name,
        level: user.level
      });
    }
  );
});

module.exports = router;
