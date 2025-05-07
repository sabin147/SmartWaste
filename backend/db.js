const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./waste.db", (err) => {
  if (err) {
    console.error("Database connection error:", err.message);
  } else {
    console.log("Connected to the waste database.");
    initializeDatabase();
  }
});

function initializeDatabase() {
  db.run(`CREATE TABLE IF NOT EXISTS waste_items (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        image_path TEXT,
        classification_result TEXT,
        confidence REAL,
        category TEXT,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);
}

module.exports = db;
