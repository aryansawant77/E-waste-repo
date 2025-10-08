// controllers/userController.js
import User from "../models/User.js";

/**
 * GET /api/users/profile
 * Protected route - `req.user` provided by protect middleware
 */
export async function getUserProfile(req, res, next) {
  try {
    const userId = req.user?.id || req.user?._id;
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

    const user = await User.findById(userId).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
  } catch (err) {
    next(err);
  }
}
