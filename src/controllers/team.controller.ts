// controllers/team.controller.ts
import { Response } from "express";
import { Types } from "mongoose";
import { Team } from "../models/team.schema";
import { User } from "../models/user.schema";
import { AuthenticatedRequest } from "../middlewares/auth.middleware";

//create a team
export const createTeam = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { name, description, members } = req.body;
    const team = new Team({
      name,
      description,
      members,
      createdBy: req.user?.id, //  TypeScript knows req.user exists
    });
    await team.save();
    res.status(201).json(team);
  } catch (err) {
    res.status(500).json({ message: "Error creating team", error: err });
  }
};

//  Get all teams
export const getTeams = async (_req: AuthenticatedRequest, res: Response) => {
  try {
    const teams = await Team.find().populate("members", "name email role").populate("createdBy", "name email role");
    res.json(teams);
  } catch (err) {
    res.status(500).json({ message: "Error fetching teams", error: err });
  }
};

//  Get single team
export const getTeamById = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const team = await Team.findById(req.params.id)
      .populate("members", "name email role")
      .populate("createdBy", "name email role");

    if (!team) return res.status(404).json({ message: "Team not found" });

    res.json(team);
  } catch (err) {
    res.status(500).json({ message: "Error fetching team", error: err });
  }
};

// Update team info
export const updateTeam = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const team = await Team.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    })
      .populate("members", "name email role")
      .populate("createdBy", "name email role");

    if (!team) return res.status(404).json({ message: "Team not found" });

    res.json(team);
  } catch (err) {
    res.status(500).json({ message: "Error updating team", error: err });
  }
};

//  Delete team
export const deleteTeam = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const team = await Team.findByIdAndDelete(req.params.id);
    if (!team) return res.status(404).json({ message: "Team not found" });

    res.json({ message: "Team deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting team", error: err });
  }
};

// Add member to a team
export const addMember = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params; // teamId
    const { userId } = req.body; // userId to add

    // 1. Check if user exists
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    // 2. Find team
    const team = await Team.findById(id);
    if (!team) return res.status(404).json({ message: "Team not found" });

    // 3. Check if user is already in the team
    if (team.members.includes(userId)) {
      return res.status(400).json({ message: "User already a member" });
    }

    // 4. Add user
    team.members.push(userId);
    await team.save();

    res.json({ message: "Member added successfully", team });
  } catch (err) {
    res.status(500).json({ message: "Error adding member", error: err });
  }
};

// Remove member from a team
export const removeMember = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id, userId } = req.params;

    const team = await Team.findById(id);
    if (!team) return res.status(404).json({ message: "Team not found" });

    // Check if user exists in members
    const isMember = team.members.some(
      (m: Types.ObjectId) => m.toString() === userId
    );

    if (!isMember) {
      return res.status(400).json({ message: "User is not a member" });
    }

    // Filter out the user
    team.members = team.members.filter(
      (m: Types.ObjectId) => m.toString() !== userId
    );

    await team.save();

    res.json({ message: "Member removed successfully", team });
  } catch (err) {
    res.status(500).json({ message: "Error removing member", error: err });
  }
};