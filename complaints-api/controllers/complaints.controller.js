const pool = require("../db");

async function getComplaints(req, res, next) {
  const { id, role } = req.userToken;
  const { done, page = 1, limit = 5 } = req.query;

  const pageNum = Number(page);
  const limitNum = Number(limit);
  const offset = (pageNum - 1) * limitNum;

  const conditions = [];
  const values = [];

  if (role !== "admin") {
    values.push(id);
    conditions.push(`user_id = $${values.length}`);
  }

  if (done === "true" || done === "false") {
    values.push(done === "true");
    conditions.push(`done = $${values.length}`);
  }

  let query = "SELECT * FROM complaints";

  const countValues = [...values];

  const whereClause =
    conditions.length > 0 ? " WHERE " + conditions.join(" AND ") : "";
  query += whereClause;

  values.push(limitNum);
  query += ` ORDER BY id DESC LIMIT $${values.length}`;

  values.push(offset);
  query += ` OFFSET $${values.length}`;

  const countQuery = "SELECT COUNT(*) FROM complaints" + whereClause;

  try {
    const complaints = await pool.query(query, values);
    const total = await pool.query(countQuery, countValues);
    res.json({
      complaints: complaints.rows,
      total: Number(total.rows[0].count),
    });
  } catch (err) {
    next(err);
  }
}

async function getComplaintById(req, res, next) {
  const { id: user_id, role } = req.userToken;
  const { id } = req.params;

  try {
    const complaints = await pool.query(
      "SELECT * FROM complaints WHERE id = $1",
      [id],
    );
    if (complaints.rows.length === 0) {
      return res.status(404).json({ error: "Not found" });
    }
    if (complaints.rows[0].user_id !== user_id && role !== "admin") {
      return res.status(403).json({ error: "Not your complaint" });
    }
    res.status(200).json(complaints.rows[0]);
  } catch (err) {
    next(err);
  }
}

async function postComplaint(req, res, next) {
  const { id } = req.userToken;
  const { name, text } = req.body;
  try {
    const newComplaints = await pool.query(
      "INSERT INTO complaints (name, text, user_id) VALUES ($1, $2, $3) RETURNING *",
      [name || "بدون اسم", text, id],
    );
    res.status(201).json(newComplaints.rows[0]);
  } catch (err) {
    next(err);
  }
}

async function patchComplaint(req, res, next) {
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
    next(err);
  }
}

async function deleteComplaint(req, res, next) {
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
    await pool.query("DELETE FROM complaints WHERE id = $1", [id]);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getComplaints,
  getComplaintById,
  postComplaint,
  patchComplaint,
  deleteComplaint,
};
