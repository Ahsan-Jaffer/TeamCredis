import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";

export const getHealthStatus = asyncHandler(async (req, res) => {
  const healthData = {
    app: "TeamCredis API",
    status: "healthy",
    environment: process.env.NODE_ENV || "development",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  };

  return res
    .status(200)
    .json(new ApiResponse(200, healthData, "Backend health check successful"));
});
