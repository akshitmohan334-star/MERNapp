import AuditLog from "../models/AuditLog.js";
import asyncHandler from "../utils/asyncHandler.js";

export const getAuditLogs = asyncHandler(async (req, res) => {
  const { ipAddress, email, url, buttonClicked, startDate, endDate } = req.query;
  const filters = {};

  if (ipAddress) {
    filters.ipAddress = { $regex: ipAddress, $options: "i" };
  }

  if (email) {
    filters.email = { $regex: email, $options: "i" };
  }

  if (url) {
    filters.url = { $regex: url, $options: "i" };
  }

  if (buttonClicked) {
    filters.buttonClicked = { $regex: buttonClicked, $options: "i" };
  }

  if (startDate || endDate) {
    filters.timestamp = {};

    if (startDate) {
      filters.timestamp.$gte = new Date(startDate);
    }

    if (endDate) {
      const inclusiveEndDate = new Date(endDate);
      inclusiveEndDate.setHours(23, 59, 59, 999);
      filters.timestamp.$lte = inclusiveEndDate;
    }
  }

  const logs = await AuditLog.find(filters).sort({ timestamp: -1 }).limit(500);

  res.json(logs);
});

export const trackPageVisit = asyncHandler(async (req, res) => {
  res.status(201).json({
    message: "Page visit tracked."
  });
});
