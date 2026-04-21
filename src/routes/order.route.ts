import express from "express";

import {
  createOrder,
  getOrder,
  getTotalSales,
  getAverageOrderValue,
  recentOrder,
} from "../controller/order.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { authRoleMiddleware } from "../middleware/authRole.middleware";

const router = express.Router();

router.post("/orders", createOrder);
router.get("/orders/:id", getOrder);

// router.use(authMiddleware, authRoleMiddleware("admin"));
router.get(
  "/sales/total",
  authMiddleware,
  authRoleMiddleware("admin"),
  getTotalSales,
);
router.get(
  "/sales/average",
  authMiddleware,
  authRoleMiddleware("admin"),
  getAverageOrderValue,
);
router.get(
  "/orders/recent",
  authMiddleware,
  authRoleMiddleware("admin"),
  recentOrder,
);

export default router;
