import {
  getPortfolioItems,
  createPortfolioItem,
  updatePortfolioItem,
  deletePortfolioItem,
} from "../services/portfolio.service.js";

export const fetchPortfolio = async (req, res) => {
  try {
    const items = await getPortfolioItems(req.user.id);
    return res.status(200).json({ success: true, data: items });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const addPortfolioItem = async (req, res) => {
  try {
    const { category, label, amount } = req.body;
    if (!category || !label || amount == null) {
      return res.status(400).json({
        success: false,
        message: "category, label, and amount are required",
      });
    }

    const item = await createPortfolioItem(req.user.id, {
      category,
      label,
      amount: Number(amount),
    });
    return res.status(201).json({ success: true, data: item });
  } catch (error) {
    const status = error.name === "ValidationError" ? 400 : 500;
    return res.status(status).json({ success: false, message: error.message });
  }
};

export const editPortfolioItem = async (req, res) => {
  try {
    const item = await updatePortfolioItem(
      req.user.id,
      req.params.id,
      req.body,
    );
    return res.status(200).json({ success: true, data: item });
  } catch (error) {
    const status = error.message.includes("not found") ? 404 : 400;
    return res.status(status).json({ success: false, message: error.message });
  }
};

export const removePortfolioItem = async (req, res) => {
  try {
    await deletePortfolioItem(req.user.id, req.params.id);
    return res
      .status(200)
      .json({ success: true, message: "Portfolio item deleted" });
  } catch (error) {
    const status = error.message.includes("not found") ? 404 : 500;
    return res.status(status).json({ success: false, message: error.message });
  }
};
