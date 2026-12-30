import Settings from "../models/settings.model.js";
import Transaction from "../models/transaction.model.js";
import Portfolio from "../models/portfolio.model.js";
import User from "../models/user.model.js";

export const getOrCreateSettings = async (userId) => {
  return Settings.findOneAndUpdate(
    { user: userId },
    { $setOnInsert: { user: userId } },
    { new: true, upsert: true },
  );
};

export const updateSettings = async (userId, data) => {
  const updates = {};
  if (data.theme !== undefined) updates.theme = data.theme;
  if (data.language !== undefined) updates.language = data.language;
  if (data.timeZone !== undefined) updates.timeZone = data.timeZone;

  return Settings.findOneAndUpdate(
    { user: userId },
    { $set: updates },
    { new: true, upsert: true, runValidators: true },
  );
};

export const deleteUserAccount = async (userId) => {
  await Transaction.deleteMany({ user: userId });
  await Portfolio.deleteMany({ user: userId });
  await Settings.deleteOne({ user: userId });

  const deletedUser = await User.findByIdAndDelete(userId);
  if (!deletedUser) {
    throw new Error("User not found");
  }
  return deletedUser;
};
