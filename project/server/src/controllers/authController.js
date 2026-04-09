import bcrypt from "bcryptjs";
import User from "../models/User.js";
import asyncHandler from "../utils/asyncHandler.js";
import createToken from "../utils/createToken.js";

const buildAuthResponse = (user) => ({
  message: "Authentication successful.",
  token: createToken(user),
  user: {
    id: user._id,
    name: user.name,
    email: user.email,
    role: user.role
  }
});

export const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    res.status(400);
    throw new Error("Name, email, and password are required.");
  }

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    res.status(400);
    throw new Error("A user with this email already exists.");
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const userCount = await User.countDocuments();

  const newUser = await User.create({
    name,
    email,
    password: hashedPassword,
    role: userCount === 0 ? "admin" : "user"
  });

  res.status(201).json({
    message: userCount === 0 ? "Admin account created successfully." : "User registered successfully.",
    token: createToken(newUser),
    user: {
      id: newUser._id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role
    }
  });
});

export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error("Email and password are required.");
  }

  const user = await User.findOne({ email });

  if (!user) {
    res.status(401);
    throw new Error("Invalid email or password.");
  }

  const isPasswordCorrect = await bcrypt.compare(password, user.password);

  if (!isPasswordCorrect) {
    res.status(401);
    throw new Error("Invalid email or password.");
  }

  res.json(buildAuthResponse(user));
});

export const getCurrentUser = asyncHandler(async (req, res) => {
  res.json({
    user: req.user
  });
});
