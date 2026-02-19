const express = require("express");
const router = express.Router();
const db = require("../db");

// Get all topics
router.get("/", (req, res) => {
  db.all("SELECT * FROM topics", [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: "Failed to fetch topics" });
    }
    res.json(rows);
  });
});

module.exports = router;
