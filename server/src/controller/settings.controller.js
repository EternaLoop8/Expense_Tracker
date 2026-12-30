import {
  getOrCreateSettings,
  updateSettings,
  deleteUserAccount,
} from "../services/settings.service.js";

export const fetchSettings = async (req, res) => {
  try {
    const settings = await getOrCreateSettings(req.user.id);
    return res.status(200).json({ success: true, data: settings });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const editSettings = async (req, res) => {
  try {
    const { theme, language, timeZone } = req.body;
    const settings = await updateSettings(req.user.id, {
      theme,
      language,
      timeZone,
    });
    return res.status(200).json({ success: true, data: settings });
  } catch (error) {
    const status = error.name === "ValidationError" ? 400 : 500;
    return res.status(status).json({ success: false, message: error.message });
  }
};

export const logout = async (_req, res) => {
  // With Bearer JWTs, the frontend deletes the stored token on receiving 200
  return res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
};

export const removeAccount = async (req, res) => {
  try {
    await deleteUserAccount(req.user.id);
    return res.status(200).json({
      success: true,
      message: "Account and associated data deleted",
    });
  } catch (error) {
    const status = error.message === "User not found" ? 404 : 500;
    return res.status(status).json({ success: false, message: error.message });
  }
};
