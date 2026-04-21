import express from "express";
import studentRoutes from "./student.route";
import bookRoutes from "./book.route";
import categoryRoutes from "./category.route";
import productRoutes from "./product.route";
import orderRoutes from "./order.route";
import accountRoutes from "./account.route";
import userRoutes from "./user.route";
import postRoutes from "./post.route";
import analyticRoute from "./analytics.route";
const router = express.Router();

router.use("/students", studentRoutes);
router.use(bookRoutes);
router.use("/categories", categoryRoutes);
router.use("/products", productRoutes);
router.use(orderRoutes);
router.use("/accounts", accountRoutes);
router.use("/users", userRoutes);
router.use("/posts", postRoutes);
router.use("/analytic", analyticRoute);

export default router;
