const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const dbPath = path.join(__dirname, '..', 'data', 'voting.db');
const fs = require('fs');
const dir = path.dirname(dbPath);
if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) console.error("DB open error:", err);
  else console.log("Connected to SQLite DB:", dbPath);
});
module.exports = db;
