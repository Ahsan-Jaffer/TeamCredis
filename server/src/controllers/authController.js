import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";
import generateToken from "../utils/generateToken.js";

const getCookieOptions = () => {
  const isProduction = process.env.NODE_ENV === "production";

  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? "none" : "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  };
};

const sendAuthResponse = (res, statusCode, user, message) => {
  const token = generateToken(user._id);

  res.cookie("token", token, getCookieOptions());

  return res.status(statusCode).json(
    new ApiResponse(
      statusCode,
      {
        user: user.toSafeObject ? user.toSafeObject() : user,
        token,
      },
      message
    )
  );
};

export const registerUser = asyncHandler(async (req, res) => {
  const {
    name,
    email,
    password,
    university = "",
    department = "",
    semester = "",
    skills = [],
  } = req.body;

  if (!name || !email || !password) {
    throw new ApiError(400, "Name, email, and password are required.");
  }

  if (password.length < 8) {
    throw new ApiError(400, "Password must be at least 8 characters.");
  }

  const normalizedEmail = email.toLowerCase().trim();

  const existingUser = await User.findOne({ email: normalizedEmail });

  if (existingUser) {
    throw new ApiError(409, "User with this email already exists.");
  }

  const user = await User.create({
    name: name.trim(),
    email: normalizedEmail,
    password,
    university,
    department,
    semester,
    skills,
  });

  return sendAuthResponse(res, 201, user, "User registered successfully.");
});

export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, "Email and password are required.");
  }

  const normalizedEmail = email.toLowerCase().trim();

  const user = await User.findOne({ email: normalizedEmail }).select("+password");

  if (!user) {
    throw new ApiError(401, "Invalid email or password.");
  }

  const isPasswordCorrect = await user.comparePassword(password);

  if (!isPasswordCorrect) {
    throw new ApiError(401, "Invalid email or password.");
  }

  user.lastLoginAt = new Date();
  await user.save({ validateBeforeSave: false });

  return sendAuthResponse(res, 200, user, "Login successful.");
});

export const getCurrentUser = asyncHandler(async (req, res) => {
  return res
    .status(200)
    .json(new ApiResponse(200, { user: req.user }, "Current user fetched."));
});

export const logoutUser = asyncHandler(async (req, res) => {
  res.clearCookie("token", getCookieOptions());

  return res
    .status(200)
    .json(new ApiResponse(200, null, "Logout successful."));
});
