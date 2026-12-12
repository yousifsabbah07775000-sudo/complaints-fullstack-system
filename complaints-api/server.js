const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "complaints_db",
  password: "1234",
  port: 5432,
});

app.get("/complaints", async (req, res) => {
  try {
    const complaints = await pool.query(
      "SELECT * FROM complaints ORDER BY id DESC",
    );
    res.json(complaints.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/complaints", async (req, res) => {
  const { name, text } = req.body;
  const date = new Date().toLocaleDateString("ar-EG");
  try {
    const newComplaints = await pool.query(
      "INSERT INTO complaints (name, text, date) VALUES ($1, $2, $3) RETURNING *",
      [name || "بدون اسم", text, date],
    );
    res.status(201).json(newComplaints.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch("/complaints/:id", async (req, res) => {
  const { id } = req.params;
  try {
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
app.delete("/complaints/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const newComplaints = await pool.query(
      "DELETE FROM complaints WHERE id = $1 RETURNING *",
      [id],
    );
    if (newComplaints.rows.length === 0) {
      return res.status(404).json({ error: "Not found" });
    }
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
