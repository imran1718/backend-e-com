import Order from "../models/Order.js";
import { sendWhatsAppMessage } from "../config/whatsapp.js";

export const cancelOrder = async (req, res) => {
  const { orderId } = req.body;

  const order = await Order.findById(orderId);
  if (!order) return res.status(404).json({ message: "Order not found" });

  order.status = "CANCELLED";
  await order.save();

  await sendWhatsAppMessage(
    order.phone,
    `❌ Order Cancelled\nOrder ID: ${order._id}\nYour order has been successfully cancelled.`
  );

  res.json({ success: true });
};
