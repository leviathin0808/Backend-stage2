import { Router } from "express";
import { register, login, getProfile, getAllUsers } from "../controllers/auth.controller";
import { authenticate, authorize } from "../middleware/auth.middleware";

const router = Router();

// Public routes
router.post("/register", register);         // POST /api/register
router.post("/login", login);               // POST /api/login

// Protected routes - semua role
router.get("/profile", authenticate, authorize("admin", "user"), getProfile);

// Admin only routes [D1]
router.get("/admin/users", authenticate, authorize("admin"), getAllUsers);

export default router;