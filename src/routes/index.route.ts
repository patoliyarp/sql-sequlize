import express from "express";
import studentRoutes from "./student.route";

const router = express.Router();

router.use("/v1/students", studentRoutes);

export default router;
