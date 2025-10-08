import Payment from "../models/Payment.js";

// Create a payment
export const createPayment = async (req, res) => {
  try {
    const { orderId, amount, method } = req.body;

    if (!orderId || !amount || !method) {
      return res.status(400).json({ message: "orderId, amount, and method are required" });
    }

    const payment = await Payment.create({
      user: req.user?._id || null,  // guest allowed
      orderId,
      amount,
      method,
      status: "success",
    });

    res.status(201).json(payment);
  } catch (error) {
    console.error("❌ Payment create error:", error);
    res.status(500).json({ message: "Failed to create payment", error: error.message });
  }
};

// Get payments for logged-in user
export const getPayments = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Login required to view payments" });
    }

    const payments = await Payment.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(payments);
  } catch (error) {
    console.error("❌ Get payments error:", error);
    res.status(500).json({ message: "Failed to fetch payments", error: error.message });
  }
};
