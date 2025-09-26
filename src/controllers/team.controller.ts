// src/controllers/team.controller.ts
import { Response, NextFunction } from "express";
import { AuthenticatedRequest } from "../middlewares/auth.middleware";
import * as teamService from "../services";
import { AppError } from "../utils/error";

export const createTeam = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const team = await teamService.createTeam(req.body, req.user?.id);
    res.status(201).json(team);
  } catch (err) {
    next(err);
  }
};

export const getTeams = async (_req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const teams = await teamService.getTeams();
    res.json(teams);
  } catch (err) {
    next(err);
  }
};

export const getTeamById = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const team = await teamService.getTeamById(req.params.id);
    if (!team) throw new AppError("Team not found", 404);
    res.json(team);
  } catch (err) {
    next(err);
  }
};

export const updateTeam = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const team = await teamService.updateTeam(req.params.id, req.body);
    if (!team) throw new AppError("Team not found", 404);
    res.json(team);
  } catch (err) {
    next(err);
  }
};

export const deleteTeam = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const team = await teamService.deleteTeam(req.params.id);
    if (!team) throw new AppError("Team not found", 404);
    res.json({ message: "Team deleted successfully" });
  } catch (err) {
    next(err);
  }
};

export const addMember = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params; // teamId
    const { userId } = req.body; // userId from body
    const team = await teamService.addMember(id, userId);
    if (!team) throw new AppError("Team not found", 404);
    res.json({ message: "Member added successfully", team });
  } catch (err) {
    next(err);
  }
};

export const removeMember = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id, userId } = req.params; // teamId + userId from params
    const team = await teamService.removeMember(id, userId);
    if (!team) throw new AppError("Team not found", 404);
    res.json({ message: "Member removed successfully", team });
  } catch (err) {
    next(err);
  }
};
