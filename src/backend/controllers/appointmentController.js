import Appointment from "../models/Appointment.js";

// Create Appointment
export const createAppointment = async (req, res) => {
  try {
    const { orderId, pickupDate, pickupTime, address, city, pincode, instructions } = req.body;

    if (!orderId || !pickupDate) {
      return res.status(400).json({ message: "Order ID and pickup date are required" });
    }

    const appointment = await Appointment.create({
      user: req.user?._id || null,   // guest checkout allowed
      order: orderId,
      pickupDate: new Date(pickupDate),
      status: "scheduled",
    });

    res.status(201).json(appointment);
  } catch (error) {
    console.error("Create appointment error:", error);
    res.status(500).json({ message: "Failed to create appointment", error: error.message });
  }
};

// ✅ Add this export
export const getAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("order")
      .sort({ createdAt: -1 });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch appointments", error: error.message });
  }
};
