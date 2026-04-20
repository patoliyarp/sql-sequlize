import { addBalance, createAccount, transfer, } from "../controller/account.controller";
import express from "express";

const router = express.Router();

router.post("/transfer", transfer);
router.post("/create-account", createAccount);
router.post("/add-balance", addBalance);

export default router;
