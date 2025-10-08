import Order from "../models/Order.js";

// Create a new order
export const createOrder = async (req, res) => {
  try {
    const { items, totalPrice, paymentMethod } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: "No items in order" });
    }

    const order = await Order.create({
      user: req.user?._id || null,  // guest allowed
      items,
      totalPrice,
      paymentMethod,
      status: "pending",
    });

    res.status(201).json(order);
  } catch (error) {
    console.error("❌ Create order error:", error);
    res.status(500).json({ message: "Failed to create order", error: error.message });
  }
};

// Get all orders for logged-in user
export const getOrders = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Login required to view orders" });
    }

    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error("❌ Get orders error:", error);
    res.status(500).json({ message: "Failed to fetch orders", error: error.message });
  }
};
