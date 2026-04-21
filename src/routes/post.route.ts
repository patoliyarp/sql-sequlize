import express from "express";
import {
  createPost,
  getAllPosts,
  getPostById,
  getPostByTags,
  searchPost,
  deletePost,
  updatePost,
} from "../controller/post.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const router = express.Router();
router.use(authMiddleware);
router.post("/", createPost);
router.put("/:id", updatePost);
router.delete("/", deletePost);
router.get("/", getAllPosts);
router.get("/search", searchPost);
router.get("/tags/:tag", getPostByTags);
router.get("/:id", getPostById);

export default router;
