import { Router } from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import {
  fetchPortfolio,
  addPortfolioItem,
  editPortfolioItem,
  removePortfolioItem,
} from "../controller/portfolio.controller.js";

const router = Router();

router.get("/", authMiddleware, fetchPortfolio);
router.post("/", authMiddleware, addPortfolioItem);
router.patch("/:id", authMiddleware, editPortfolioItem);
router.delete("/:id", authMiddleware, removePortfolioItem);

export default router;
