import express from "express";
import { cancelOrder } from "../controllers/orderController.js";

const router = express.Router();

router.post("/cancel", cancelOrder);

export default router;
