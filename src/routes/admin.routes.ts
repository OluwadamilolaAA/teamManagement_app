import express from "express";
import { authenticate, authorize } from "../middlewares/auth.middleware";

// 🔥 Import the admin controller using *
import * as adminController from "../controllers";

const router = express.Router();

// Protected routes for admin only
router.get("/", authenticate, authorize(["admin"]), adminController.adminController.getUsers);
router.get("/:id", authenticate, authorize(["admin"]), adminController.adminController.getUserById);
router.put(
  "/promote/:id",
  authenticate,
  authorize(["admin"]),
  adminController.adminController.promoteUser
);

export default router;
