import express from "express";
import { createPayment, getPayments } from "../controllers/paymentController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", createPayment);      // guest payments allowed
router.get("/", protect, getPayments); // logged-in users only

export default router;
