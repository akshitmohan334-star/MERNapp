import express from "express";
import { deleteUser, getAllUsers, updateUserRole } from "../controllers/userController.js";
import { authorizeRoles, verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(verifyToken, authorizeRoles("admin"));

router.get("/", getAllUsers);
router.patch("/:id/role", updateUserRole);
router.delete("/:id", deleteUser);

export default router;
