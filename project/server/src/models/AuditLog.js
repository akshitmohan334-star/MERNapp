import mongoose from "mongoose";

const auditLogSchema = new mongoose.Schema(
  {
    ipAddress: {
      type: String,
      default: "Unknown"
    },
    email: {
      type: String,
      default: "Guest"
    },
    method: {
      type: String,
      required: true
    },
    url: {
      type: String,
      required: true
    },
    buttonClicked: {
      type: String,
      default: "N/A"
    },
    dataSubmitted: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    },
    statusCode: {
      type: Number,
      default: 200
    },
    userAgent: {
      type: String,
      default: "Unknown"
    },
    timestamp: {
      type: Date,
      default: Date.now
    }
  },
  {
    collection: "audit_logs"
  }
);

const AuditLog = mongoose.model("AuditLog", auditLogSchema);

export default AuditLog;
