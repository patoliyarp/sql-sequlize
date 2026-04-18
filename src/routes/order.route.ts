import express from "express";

import {
  createOrder,
  getOrder,
  getTotalSales,
  getAverageOrderValue,
  recentOrder,
} from "../controller/order.controller";

const router = express.Router();

router.post("/orders", createOrder);
router.get("/orders/:id", getOrder);
router.get("/sales/total", getTotalSales);
router.get("/sales/average", getAverageOrderValue);
router.get("/orders/recent", recentOrder);

export default router;
