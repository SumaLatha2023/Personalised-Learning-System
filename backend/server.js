const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const db = require("./db");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running!");
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const quizRoutes = require("./routes/quizRoutes");
app.use("/api/quiz", quizRoutes);

const recommendationRoutes = require("./routes/recommendationRoutes");
app.use("/api/recommendation", recommendationRoutes);

const topicRoutes = require("./routes/topicRoutes");
app.use("/api/topics", topicRoutes);

const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);
