const { z } = require("zod");

const loginSchema = z.object({
  email: z.email("البريد الإلكتروني غير صحيح"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const registerSchema = z.object({
  name: z.string().trim().min(2, "الاسم قصير جداً"),
  email: z.email("البريد الإلكتروني غير صحيح"),
  password: z.string().min(9, "Password must be at least 9 characters"),
});

module.exports = { loginSchema, registerSchema };
