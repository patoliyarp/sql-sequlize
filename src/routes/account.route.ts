import {
  addBalance,
  createAccount,
  transfer,
} from "../controller/account.controller";
import express from "express";
import { authMiddleware } from "../middleware/auth.middleware";

const router = express.Router();

router.use(authMiddleware);
router.post("/create-account", createAccount);
router.post("/add-balance", addBalance);
router.post("/transfer", transfer);

export default router;
