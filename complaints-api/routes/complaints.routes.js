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

router.get("/complaints", verifyToken, getComplaints);
router.get("/complaints/:id", verifyToken, getComplaintById);
router.post("/complaints", verifyToken, postComplaint);
router.patch("/complaints/:id", verifyToken, patchComplaint);
router.delete("/complaints/:id", verifyToken, deleteComplaint);

module.exports = router;