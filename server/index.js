import express from "express";
import mysql from "mysql2/promise";
console.log(process.env.DB_SSL, typeof process.env.DB_SSL);
const db = mysql.createPool({
  port: Number(process.env.DB_PORT),
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  ssl: Boolean(process.env.DB_SSL) === true ? { minVersion: "TLSv1.2" } : undefined,
});

const app = express();
app.use(express.json());

app.post("/api/sessions", async (req, res) => {
  const { playerId, bpm, seconds } = req.body;
  // 1. your check
  if (!playerId || !Number.isInteger(bpm) || !Number.isInteger(seconds) || bpm <= 0 || seconds <= 0) {
    return res.status(400).json({ error: "Invalid session" });
  }
  const [result] = await db.query(
    "INSERT INTO sessions (player_id, bpm, seconds) VALUES (?, ?, ?)",
    [playerId, bpm, seconds]
  );
  res.status(201).json({ id: result.insertId });
});

app.get("/api/sessions", async (req, res) => {
  const { playerId } = req.query;
  // 2. your query
  const [rows] = await db.query("SELECT * FROM sessions WHERE player_id = ? ORDER BY created_at DESC LIMIT 20", [playerId]);
  res.json(rows);
});

app.listen(3001, () => console.log("API on http://localhost:3001"));