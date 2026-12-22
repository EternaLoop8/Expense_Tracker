import express from "express";

import {
  addTransaction,
  getTransactions,
  removeTransaction,
  editTransaction,
} from "../controller/transaction.controller.js";

import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

// Protected routes
router.post("/", authMiddleware, addTransaction);
router.get("/", authMiddleware, getTransactions);
router.patch("/:id", authMiddleware, editTransaction);
router.delete("/:id", authMiddleware, removeTransaction);

export default router;