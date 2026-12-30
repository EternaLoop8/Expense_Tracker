import Portfolio from "../models/portfolio.model.js";

export const getPortfolioItems = async (userId) => {
  return Portfolio.find({ user: userId }).sort({ createdAt: -1 });
};

export const createPortfolioItem = async (userId, data) => {
  return Portfolio.create({
    user: userId,
    category: data.category,
    label: data.label,
    amount: data.amount,
  });
};

export const updatePortfolioItem = async (userId, itemId, data) => {
  const item = await Portfolio.findOneAndUpdate(
    { _id: itemId, user: userId },
    data,
    { new: true, runValidators: true },
  );
  if (!item) {
    throw new Error("Portfolio item not found");
  }
  return item;
};

export const deletePortfolioItem = async (userId, itemId) => {
  const item = await Portfolio.findOneAndDelete({ _id: itemId, user: userId });
  if (!item) {
    throw new Error("Portfolio item not found");
  }
  return item;
};
