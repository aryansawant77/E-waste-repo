import express from "express";
import { createAppointment, getAppointments } from "../controllers/appointmentController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// ✅ Guest appointments allowed
router.post("/", createAppointment);

// ✅ Only logged in users can see history
router.get("/", protect, getAppointments);

export default router;
