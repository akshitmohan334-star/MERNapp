import AuditLog from "../models/AuditLog.js";
import sanitizeAuditData from "../utils/sanitizeAuditData.js";

const getClientIpAddress = (req) => {
  const forwardedFor = req.headers["x-forwarded-for"];

  if (typeof forwardedFor === "string" && forwardedFor.length > 0) {
    return forwardedFor.split(",")[0].trim();
  }

  return req.ip || req.socket?.remoteAddress || "Unknown";
};

const getButtonClicked = (req) =>
  req.headers["x-button-clicked"] || req.body?.buttonClicked || "N/A";

const getVisitedUrl = (req) =>
  req.headers["x-current-route"] || req.body?.url || req.originalUrl;

export const auditLogger = (req, res, next) => {
  res.on("finish", async () => {
    try {
      await AuditLog.create({
        ipAddress: getClientIpAddress(req),
        email: req.user?.email || req.body?.email || "Guest",
        method: req.method,
        url: getVisitedUrl(req),
        buttonClicked: getButtonClicked(req),
        dataSubmitted: sanitizeAuditData(req),
        statusCode: res.statusCode,
        userAgent: req.headers["user-agent"] || "Unknown",
        timestamp: new Date()
      });
    } catch (error) {
      console.error("Audit logging failed:", error.message);
    }
  });

  next();
};
