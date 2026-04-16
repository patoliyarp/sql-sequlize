import express from "express";
import studentRoutes from "./student.route";

const router = express.Router();

router.use("/v1/students", studentRoutes);
//add book route
import bookRoutes from "./book.route";
router.use("/v1", bookRoutes);
export default router;
