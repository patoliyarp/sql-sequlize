import { Router } from "express";
import {
  rankUserByPostCount,
  topLikedPosts,
  getUserPostsWithLag,
  userPostStats,
  searchByMetadata,
  topCustomers,
} from "../controller/analytic.controller";
import { authMiddleware } from "../middleware/auth.middleware";
import { authRoleMiddleware } from "../middleware/authRole.middleware";

const router = Router();
router.use(authMiddleware, authRoleMiddleware("admin"));
router.get("/users/rank", rankUserByPostCount);
router.get("/posts/top-liked", topLikedPosts);
router.get("/posts/timeline", getUserPostsWithLag);
router.get("/users/stats", userPostStats);
router.get("/posts/metadata", searchByMetadata);

router.get("/customers/top", topCustomers);
export default router;
