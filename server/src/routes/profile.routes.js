import { Router } from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import {
  fetchProfile,
  addProfileDetails,
  editCredentials,
} from "../controller/profile.controller.js";

const router = Router();

router.get("/", authMiddleware, fetchProfile);
router.post("/", authMiddleware, addProfileDetails);
router.patch("/", authMiddleware, editCredentials);

export default router;
