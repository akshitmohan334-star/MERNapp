import express from "express";
import { getAuditLogs, trackPageVisit } from "../controllers/auditController.js";
import { authorizeRoles, verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/page-visit", trackPageVisit);
router.get("/", verifyToken, authorizeRoles("admin"), getAuditLogs);

export default router;
