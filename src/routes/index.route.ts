import express from "express";
import studentRoutes from "./student.route";
import bookRoutes from "./book.route";
import categoryRoutes from "./category.route";
import productRoutes from "./product.route";
import orderRoutes from "./order.route";
import accountRoutes from "./account.route";
const router = express.Router();

router.use("/v1/students", studentRoutes);
router.use("/v1", bookRoutes);
router.use("/v1/categories", categoryRoutes);
router.use("/v1/products", productRoutes);
router.use("/v1", orderRoutes);
router.use("/v1/accounts", accountRoutes);

export default router;
