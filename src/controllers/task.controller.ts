import { Response, NextFunction } from "express";
import { AuthenticatedRequest } from "../middlewares/auth.middleware";
import * as taskService from "../services";
import { AppError } from "../utils/error";

export const createTask = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const task = await taskService.taskService.createTask(req.body, req.user?.id);
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
};

export const getTasks = async (_req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const tasks = await taskService.taskService.getTasks();
    res.json(tasks);
  } catch (err) {
    next(err);
  }
};

export const getTaskById = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const task = await taskService.taskService.getTaskById(req.params.id);
    if (!task) throw new AppError("Team not found", 404);
    res.json(task);
  } catch (err) {
    next(err);
  }
};

export const updateTask = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const task = await taskService.taskService.updateTask(req.params.id, req.body);
    if (!task) throw new AppError("Team not found", 404);
    res.json(task);
  } catch (err) {
    next(err);
  }
};

export const updateTaskStatus = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const task = await taskService.taskService.updateTaskStatus(req.params.id, req.body.status);
    if (!task) throw new AppError("Team not found", 404);
    res.json(task);
  } catch (err) {
    next(err);
  }
};

export const deleteTask = async (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
  try {
    const task = await taskService.taskService.deleteTask(req.params.id);
    if (!task) throw new AppError("Team not found", 404);
    res.json({ message: "Task deleted successfully" });
  } catch (err) {
    next(err);
  }
};
