//add routing for category
import express from "express";
import {
  addCategory,
  getAllCategories,
  updateCategory,
} from "../controller/category.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { authRoleMiddleware } from "../middleware/authRole.middleware";
const router = express.Router();

router.use(authMiddleware, authRoleMiddleware("admin"));
router.post("/", addCategory);
router.get("/", getAllCategories);
router.put("/:id", updateCategory);

export default router;
