import { getDashboardData } from "../services/dashboard.service.js";

export const getDashboard = async (req, res) => {
  try {
    const dashboardData = await getDashboardData(req.user.id);

    return res.status(200).json({
      success: true,
      data: dashboardData,
    });
  } catch (error) {
    if (error.message === "User not found") {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to load dashboard data",
    });
  }
};
