// src/routes/team.routes.ts
import express from "express";
import { body, param } from "express-validator";
import {
  createTeam,
  updateTeam,
  deleteTeam,
  getTeams,
  addMember,
  removeMember,
} from "../controllers/team.controller";
import { authenticate, authorize } from "../middlewares/auth.middleware";
import { validate } from "../middlewares/validate.middleware";

const router = express.Router();

// Get all teams
router.get("/", authenticate, getTeams);

// Create team (admin or manager only)
router.post(
  "/",
  authenticate,
  authorize(["admin", "manager"]),
  [body("name").notEmpty().withMessage("Team name is required"), validate],
  createTeam
);

// Update team
router.put(
  "/:id",
  authenticate,
  authorize(["admin", "manager"]),
  [
    param("id").isMongoId().withMessage("Team ID must be valid"),
    body("name").optional().notEmpty().withMessage("Team name cannot be empty"),
    validate,
  ],
  updateTeam
);

// Delete team
router.delete(
  "/:id",
  authenticate,
  authorize(["admin"]),
  [param("id").isMongoId().withMessage("Team ID must be valid"), validate],
  deleteTeam
);

// Add member to team
router.post(
  "/:id/members",
  authenticate,
  authorize(["admin", "manager"]),
  [
    param("id").isMongoId().withMessage("Team ID must be valid"),
    body("userId").isMongoId().withMessage("User ID must be valid"),
    validate,
  ],
  addMember
);

// Remove member from team
router.delete(
  "/:id/members/:userId",
  authenticate,
  authorize(["admin", "manager"]),
  [
    param("id").isMongoId().withMessage("Team ID must be valid"),
    param("userId").isMongoId().withMessage("User ID must be valid"),
    validate,
  ],
  removeMember
);

export default router;
