// models/Product.js
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    category: { type: String, required: true }, // e.g., "Air Conditioner"
    type: { type: String, required: true },     // e.g., "Split AC"
    name: { type: String, required: true },     // e.g., "LG Split AC"
    brand: { type: String, required: false },   // e.g., "LG"
    model: { type: String, required: false },   // e.g., "XYZ123"
    price: { type: Number, default: 0 },
    description: { type: String },
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
