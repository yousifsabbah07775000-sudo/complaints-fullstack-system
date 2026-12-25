const { z } = require("zod");

const createComplaintSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "الاسم قصير جداً")
    .max(100, "الاسم طويل جدا")
    .optional(),
  text: z.string().trim().min(10, "شكوي قصيرة جدا").max(2000, "شكوي طويلة جدا"),
});

const idParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

const getComplaintsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(5),
  done: z.enum(["true", "false"]).optional(),
});

module.exports = {
  createComplaintSchema,
  idParamSchema,
  getComplaintsQuerySchema,
};
