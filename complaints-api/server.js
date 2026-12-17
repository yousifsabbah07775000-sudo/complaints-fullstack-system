const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;
  const password_hash = await bcrypt.hash(password, 10);
  try {
    const users = await pool.query(
      "INSERT INTO users (name, email, password_hash) VALUES ($1,$2,$3) RETURNING id, name, email, role",
      [name, email, password_hash],
    );
    const user = users.rows[0];
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );
    res.status(201).json({ token, user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const result = await pool.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);
    if (result.rows.length === 0) {
      return res.status(401).json({ error: "Invalid email or password" });
    }
    const user = result.rows[0];
    const passTrue = await bcrypt.compare(password, user.password_hash);
    if (!passTrue) {
      return res.status(401).json({ error: "Invalid email or password" });
    }
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );
    res.status(200).json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

function verifyToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Access denied" });
  }

  try {
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    req.userToken = decodedToken;
    next();
  } catch (err) {
    res.status(403).json({ error: "Invalid token" });
  }
}

app.get("/complaints", verifyToken, async (req, res) => {
  const { id, role } = req.userToken;
  try {
    if (role === "admin") {
      const complaints = await pool.query(
        "SELECT * FROM complaints ORDER BY id DESC",
      );
      res.json(complaints.rows);
    } else {
      const complaints = await pool.query(
        "SELECT * FROM complaints WHERE user_id = $1",
        [id],
      );
      res.json(complaints.rows);
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/complaints", verifyToken, async (req, res) => {
  const { id } = req.userToken;
  const { name, text } = req.body;
  const date = new Date().toLocaleDateString("ar-EG");
  try {
    const newComplaints = await pool.query(
      "INSERT INTO complaints (name, text, date, user_id) VALUES ($1, $2, $3, $4) RETURNING *",
      [name || "بدون اسم", text, date, id],
    );
    res.status(201).json(newComplaints.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch("/complaints/:id", verifyToken, async (req, res) => {
  const { role } = req.userToken;
  const { id } = req.params;
  try {
    if (role !== "admin") {
      return res.status(403).json({ error: "Admins only" });
    }
    const newComplaints = await pool.query(
      "UPDATE complaints SET done = NOT done WHERE id = $1 RETURNING *",
      [id],
    );
    if (newComplaints.rows.length === 0) {
      return res.status(404).json({ error: "Not found" });
    }
    res.status(200).json(newComplaints.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.delete("/complaints/:id", verifyToken, async (req, res) => {
  const { id: user_id, role } = req.userToken;
  const { id } = req.params;
  try {
    const result = await pool.query("SELECT * FROM complaints WHERE id = $1", [
      id,
    ]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Not found" });
    }
    if (result.rows[0].user_id !== user_id && role !== "admin") {
      return res.status(403).json({ error: "Not Your Complaint To Delete" });
    }
    const newComplaints = await pool.query(
      "DELETE FROM complaints WHERE id = $1 RETURNING *",
      [id],
    );
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
