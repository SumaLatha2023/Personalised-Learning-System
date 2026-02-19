const sqlite3 = require("sqlite3").verbose();

// Create or open database file
const db = new sqlite3.Database("learning.db", (err) => {
  if (err) {
    console.log("Database connection error", err);
  } else {
    console.log("SQLite database connected");
  }
});

// Create tables
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      password TEXT,
      name TEXT,
      level TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS quiz_attempts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT,
      topic TEXT,
      score INTEGER,
      difficulty TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS recommendations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT,
      recommended_topic TEXT,
      difficulty_adjustment TEXT
    )
  `);

  db.run(`
  CREATE TABLE IF NOT EXISTS topics (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT UNIQUE,
    difficulty TEXT
  )
`);

});

db.run(`INSERT OR IGNORE INTO topics (name, difficulty) VALUES
  ('Basics of Programming', 'Easy'),
  ('Machine Learning Basics', 'Medium'),
  ('Neural Networks Basics', 'Hard')
`);

db.run(`
  INSERT OR IGNORE INTO users (id, password, name, level)
  VALUES ('U55', '123456', 'Test Student', 'Beginner')
`);

module.exports = db;
