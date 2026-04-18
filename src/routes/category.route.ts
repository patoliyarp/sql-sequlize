//add routing for category
import express from "express";
import {
  addCategory,
  getAllCategories,
  updateCategory,
} from "../controller/category.controller";

const router = express.Router();

router.post("/", addCategory);
router.get("/", getAllCategories);
router.put("/:id", updateCategory);

export default router;
