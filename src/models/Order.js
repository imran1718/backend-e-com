import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  items: Array,
  amount: Number,
  status: { type: String, default: "PLACED" },
  paymentId: String,
  phone: String,
}, { timestamps: true });

export default mongoose.model("Order", orderSchema);
