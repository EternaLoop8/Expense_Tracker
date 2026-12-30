import { Router } from "express";
import authmiddleware from "../middleware/auth.middleware.js";
import { getDashboard } from "../controller/dashboard.controller.js";

const router = Router();

// GET /api/dashboard
router.get("/", authmiddleware, getDashboard);

export default router;
