import express from "express";
import {
  createTeam,
  getTeams,
  getTeamById,
  updateTeam,
  deleteTeam,
  addMember,
  removeMember,
} from "../controllers/team.controller";
import { authenticate, authorize } from "../middlewares/auth.middleware";

const router = express.Router();

// Create team (Admin/Manager)
router.post("/", authenticate, authorize(["admin", "manager"]), createTeam);

// Get all teams (any logged-in user)
router.get("/", authenticate, getTeams);

// Get single team by ID (any logged-in user)
router.get("/:id", authenticate, getTeamById);

// Update team (Admin/Manager)
router.put("/:id", authenticate, authorize(["admin", "manager"]), updateTeam);

// Delete team (Admin only)
router.delete("/:id", authenticate, authorize(["admin"]), deleteTeam);

// Add member to team (Manager/Admin only)
router.post("/:id/members", authenticate, authorize(["admin", "manager"]), addMember);

// Remove member from team (Manager/Admin only)
router.delete("/:id/members/:userId", authenticate, authorize(["admin", "manager"]), removeMember);
  

export default router;
