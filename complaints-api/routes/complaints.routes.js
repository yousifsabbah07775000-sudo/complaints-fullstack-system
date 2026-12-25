const express = require("express");
const router = express.Router();
const {
  getComplaints,
  getComplaintById,
  postComplaint,
  patchComplaint,
  deleteComplaint,
} = require("../controllers/complaints.controller");
const verifyToken = require("../middleware/auth.middleware");
const validate = require("../middleware/validate.middleware");
const {
  createComplaintSchema,
  idParamSchema,
  getComplaintsQuerySchema,
} = require("../validations/complaints.validation");

router.get("/complaints", verifyToken, validate(getComplaintsQuerySchema, "query"), getComplaints);
router.get("/complaints/:id", verifyToken, validate(idParamSchema, "params"), getComplaintById);
router.post("/complaints", verifyToken, validate(createComplaintSchema), postComplaint);
router.patch("/complaints/:id", verifyToken, validate(idParamSchema, "params"), patchComplaint);
router.delete("/complaints/:id", verifyToken, validate(idParamSchema, "params"), deleteComplaint);

module.exports = router;
