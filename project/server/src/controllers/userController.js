import User from "../models/User.js";
import asyncHandler from "../utils/asyncHandler.js";

export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select("-password").sort({ createdAt: -1 });

  res.json(users);
});

export const updateUserRole = asyncHandler(async (req, res) => {
  const { role } = req.body;

  if (!["user", "admin"].includes(role)) {
    res.status(400);
    throw new Error("Role must be either user or admin.");
  }

  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error("User not found.");
  }

  if (String(req.user._id) === String(user._id) && role !== user.role) {
    res.status(400);
    throw new Error("Admin cannot change their own role.");
  }

  user.role = role;
  await user.save();

  res.json({
    message: "User role updated successfully.",
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
});

export const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error("User not found.");
  }

  if (String(req.user._id) === String(user._id)) {
    res.status(400);
    throw new Error("Admin cannot delete their own account.");
  }

  if (user.role === "admin") {
    const adminCount = await User.countDocuments({ role: "admin" });

    if (adminCount <= 1) {
      res.status(400);
      throw new Error("You must keep at least one admin account.");
    }
  }

  await user.deleteOne();

  res.json({
    message: "User deleted successfully."
  });
});
