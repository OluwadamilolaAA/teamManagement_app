import express from "express";
import { register, login, updateProfile } from "../controllers/user.controller";
import { authenticate } from "../middlewares/auth.middleware"; 

const router = express.Router();

// Public routes
router.post("/register", register);
router.post("/login", login);

// Protected route (user must be logged in)
router.put("/profile", authenticate, updateProfile);

export default router;
