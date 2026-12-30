import bcrypt from "bcrypt";
import User from "../models/user.model.js";

// GET profile details (password stays excluded because of select: false)
export const getProfile = async (userId) => {
  const user = await User.findById(userId).select(
    "name email avatar dob location gender",
  );
  if (!user) {
    throw new Error("User not found");
  }
  return user;
};

// POST profile details (fills in DP, DOB, location, gender if not set yet)
export const saveProfileDetails = async (userId, data) => {
  const user = await User.findById(userId).select(
    "name email avatar dob location gender",
  );
  if (!user) {
    throw new Error("User not found");
  }

  if (!user.avatar && data.avatar !== undefined) user.avatar = data.avatar;
  if (!user.dob && data.dob !== undefined) user.dob = data.dob;
  if (!user.location && data.location !== undefined) {
    user.location = data.location;
  }
  if (!user.gender && data.gender !== undefined) user.gender = data.gender;

  await user.save();
  return user;
};

// PATCH account credentials (name, email, password)
export const updateCredentials = async (userId, data) => {
  const user = await User.findById(userId).select("+password");
  if (!user) {
    throw new Error("User not found");
  }

  const changingSensitive = Boolean(data.email || data.newPassword);
  if (changingSensitive) {
    if (!data.currentPassword) {
      const err = new Error("currentPassword is required");
      err.statusCode = 400;
      throw err;
    }

    const isMatch = await bcrypt.compare(data.currentPassword, user.password);
    if (!isMatch) {
      const err = new Error("Current password is incorrect");
      err.statusCode = 401;
      throw err;
    }
  }

  if (data.name) user.name = data.name;
  if (data.email) user.email = data.email;
  // Set plain password only if your user.model.js hashes it in a pre("save") hook;
  // otherwise hash it right here with bcrypt.hash(data.newPassword, 10)
  if (data.newPassword) user.password = data.newPassword;

  await user.save();

  const safeUser = user.toObject();
  delete safeUser.password;
  return safeUser;
};
