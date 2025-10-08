import express from "express";
import { createOrder, getOrders } from "../controllers/orderController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", createOrder);       // guest checkout allowed
router.get("/", protect, getOrders); // logged-in users only

export default router;
