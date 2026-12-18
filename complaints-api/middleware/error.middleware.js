function errorHandler(err, req, res, next) {
  console.error(err);
  if (err.code === "23505") {
    return res.status(409).json({ error: "البريد الإلكتروني مسجل بالفعل" });
  } else if (err.code === "22P02") {
    return res.status(400).json({ error: "صيغة المعرّف غير صحيحة" });
  } else {
    res.status(500).json({ error: "حدث خطأ داخلي في السيرفر" });
  }
}

module.exports = errorHandler;
