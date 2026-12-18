const pool = require("../db");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

async function register(req, res, next) {
  const { name, email, password } = req.body;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!name?.trim() || !email?.trim() || !password?.trim()) {
    return res.status(400).json({ error: "يجب ملء جميع حقول انشاء حساب" });
  }
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: "يجب ادخال بريد الكتروني صحيح" });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: "يجب انشاء كلمة سر قوية" });
  }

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
    next(err);
  }
}

async function login(req, res, next) {
  const { email, password } = req.body;
  if (!email?.trim() || !password?.trim()) {
    return res.status(400).json({ error: "يجب ملء جميع حقول تسجيل الدخول" });
  }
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
    next(err);
  }
}

module.exports = { register, login };
