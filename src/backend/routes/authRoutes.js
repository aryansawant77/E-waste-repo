// routes/authRoutes.js
import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";

const router = express.Router();

/**
 * POST /api/auth/register
 * body: { name, email, phone?, password }
 */
router.post("/register", registerUser);

/**
 * POST /api/auth/login
 * body: { email, password }
 */
router.post("/login", loginUser);

const createOrder = async (req, res) => {
  try {
    const order = new Order({
      user: req.user?._id || null, // ✅ if logged in, attach user, else null
      ...req.body,
    });
    const saved = await order.save();
    res.status(201).json(saved);
  } catch (error) {
    res.status(500).json({ message: "Failed to create order", error: error.message });
  }
};


export default router;
