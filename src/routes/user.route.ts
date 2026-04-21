import { signup, signin, updateUser } from "../controller/user.controller";

import express from "express";
import { authMiddleware } from "../middleware/auth.middleware";

const router = express.Router();

router.post("/signup", signup);
router.post("/signin", signin);

router.put("/:id", authMiddleware, updateUser);

export default router;
