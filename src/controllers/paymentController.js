import { razorpay } from "../config/razorpay.js";
import Order from "../models/Order.js";
import { sendWhatsAppMessage } from "../config/whatsapp.js";

export const createOrder = async (req, res) => {
  const { amount, items, phone } = req.body;

  const razorOrder = await razorpay.orders.create({
    amount: amount * 100,
    currency: "INR",
  });

  const order = await Order.create({
    items,
    amount,
    paymentId: razorOrder.id,
    phone,
  });

  res.json({ razorOrder, order });
};

export const paymentSuccess = async (req, res) => {
  const { orderId } = req.body;

  const order = await Order.findById(orderId);
  order.status = "PAID";
  await order.save();

  await sendWhatsAppMessage(
    order.phone,
    `✅ Order Confirmed!\nOrder ID: ${order._id}\nAmount: ₹${order.amount}`
  );

  res.json({ success: true });
};
