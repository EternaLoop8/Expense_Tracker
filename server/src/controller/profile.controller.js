import {
  getProfile,
  saveProfileDetails,
  updateCredentials,
} from "../services/profile.service.js";

export const fetchProfile = async (req, res) => {
  try {
    const profile = await getProfile(req.user.id);
    return res.status(200).json({ success: true, data: profile });
  } catch (error) {
    const status = error.message === "User not found" ? 404 : 500;
    return res.status(status).json({ success: false, message: error.message });
  }
};

export const addProfileDetails = async (req, res) => {
  try {
    const { avatar, dp, dob, location, gender } = req.body;
    const profile = await saveProfileDetails(req.user.id, {
      avatar: avatar ?? dp,
      dob: dob ? new Date(dob) : undefined,
      location,
      gender,
    });
    return res.status(200).json({ success: true, data: profile });
  } catch (error) {
    const status = error.name === "ValidationError" ? 400 : 500;
    return res.status(status).json({ success: false, message: error.message });
  }
};

export const editCredentials = async (req, res) => {
  try {
    const { name, email, currentPassword, newPassword } = req.body;
    const updated = await updateCredentials(req.user.id, {
      name,
      email,
      currentPassword,
      newPassword,
    });
    return res.status(200).json({ success: true, data: updated });
  } catch (error) {
    const status =
      error.statusCode ||
      (error.code === 11000 || error.name === "ValidationError" ? 400 : 500);
    return res.status(status).json({ success: false, message: error.message });
  }
};
