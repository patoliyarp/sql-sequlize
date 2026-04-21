import express from "express";
import {
  addProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from "../controller/product.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { authRoleMiddleware } from "../middleware/authRole.middleware";

const router = express.Router();

router.get("/", getProducts);
// router.use(authMiddleware, authRoleMiddleware("admin"));
router.post("/", addProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

export default router;
