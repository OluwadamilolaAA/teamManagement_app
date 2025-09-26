import { Request, Response, NextFunction } from "express";
import { adminService } from "../services";
import { AppError } from "../utils/error";

// Wrap all controller functions in an object
export const adminController = {
  getUsers: async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const users = await adminService.getUsers();
      res.json(users);
    } catch (err) {
      next(err);
    }
  },

  getUserById: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await adminService.getUserById(req.params.id);
      if (!user) throw new AppError("Team not found", 404);
      res.json(user);
    } catch (err) {
      next(err);
    }
  },

  promoteUser: async (req: Request, res: Response, next: NextFunction) => {
    const { role } = req.body;
    const { id } = req.params;

    try {
      const user = await adminService.promoteUser(id, role);
      res.status(200).json({ message: `User promoted to ${role}`, user });
    } catch (err) {
      next(err);
    }
  },
};
