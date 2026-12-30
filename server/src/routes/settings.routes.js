import { Router } from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import {
  fetchSettings,
  editSettings,
  logout,
  removeAccount,
} from "../controller/settings.controller.js";

const router = Router();

router.get("/", authMiddleware, fetchSettings);
router.patch("/", authMiddleware, editSettings);
router.post("/logout", authMiddleware, logout);
router.delete("/account", authMiddleware, removeAccount);

export default router;
