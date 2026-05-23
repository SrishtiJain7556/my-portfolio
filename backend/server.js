// ===== IMPORTS =====
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// ===== MIDDLEWARE =====
app.use(cors());
app.use(express.json());

// ===== MYSQL CONNECTION =====
const db = mysql.createConnection({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "",
  database: process.env.DB_NAME || "portfolio_db",
});

db.connect((err) => {
  if (err) {
    console.error("❌ MySQL connection failed:", err.message);
    return;
  }
  console.log("✅ Connected to MySQL database!");
});

// ===== ROUTES =====

// GET all projects
app.get("/api/projects", (req, res) => {
  const query = "SELECT * FROM projects ORDER BY created_at DESC";
  db.query(query, (err, results) => {
    if (err) {
      console.error("DB error:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(results);
  });
});

// GET single project
app.get("/api/projects/:id", (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM projects WHERE id = ?", [id], (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (results.length === 0) return res.status(404).json({ error: "Project not found" });
    res.json(results[0]);
  });
});

// POST add a new project
app.post("/api/projects", (req, res) => {
  const { name, description, tech_stack, github_link, image_url } = req.body;

  if (!name || !description || !tech_stack) {
    return res.status(400).json({ error: "name, description, and tech_stack are required" });
  }

  const query = `
    INSERT INTO projects (name, description, tech_stack, github_link, image_url)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(query, [name, description, tech_stack, github_link || null, image_url || null], (err, result) => {
    if (err) {
      console.error("DB error:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(201).json({ message: "Project added!", id: result.insertId });
  });
});

// DELETE a project
app.delete("/api/projects/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM projects WHERE id = ?", [id], (err) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json({ message: "Project deleted!" });
  });
});

// Health check
app.get("/", (req, res) => {
  res.json({ message: "Portfolio API is running 🚀" });
});

// ===== START SERVER =====
app.listen(PORT, () => {
 console.log(`🚀 Server running at http://localhost:${PORT}`);
});
