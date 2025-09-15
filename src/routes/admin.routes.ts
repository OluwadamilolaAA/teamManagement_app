import express from "express";
import { getUsers, getUserById, promoteUser } from "../controllers/admin.controller";
import { authenticate, authorize } from "../middlewares/auth.middleware";

const router = express.Router();

// Protected: Admin only
router.get("/", authenticate, authorize(["admin"]), getUsers);
router.get("/:id", authenticate, authorize(["admin"]), getUserById);

// 🔥 added: promote user route
router.put("/promote/:id", authenticate, authorize(["admin"]), promoteUser);

export default router;
