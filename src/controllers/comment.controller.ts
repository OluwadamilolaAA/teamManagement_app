// src/controllers/comment.controller.ts
import { Response, NextFunction } from "express";
import { AuthenticatedRequest } from "../middlewares/auth.middleware";
import { commentService } from "../services";
import { AppError } from "../utils/error";

export const createComment = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const comment = await commentService.createComment(req.body, req.user?.id);
    res.status(201).json(comment);
  } catch (err) {
    next(err);
  }
};

export const getComments = async (
  _req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const comments = await commentService.getComments();
    res.json(comments);
  } catch (err) {
    next(err);
  }
};

export const updateComment = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const comment = await commentService.updateComment(req.params.id, req.body);
    if (!comment) throw new AppError("Comment not found", 404);
    res.json(comment);
  } catch (err) {
    next(err);
  }
};

export const deleteComment = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const comment = await commentService.deleteComment(req.params.id);
    if (!comment) throw new AppError("Comment not found", 404);
    res.json({ message: "Comment deleted successfully" });
  } catch (err) {
    next(err);
  }
};
