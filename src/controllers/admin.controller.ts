// controllers/user.controller.ts
import { Request, Response } from "express";
import { User } from "../models/user.schema"

export const getUsers = async (_req: Request, res: Response) => {
  const users = await User.find().select("-password");
  res.json(users);
};

export const getUserById = async (req: Request, res: Response) => {
  const user = await User.findById(req.params.id).select("-password");
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
};

export const promoteUser = async (req: Request, res: Response) => {
  const { role } = req.body;
  const { id } = req.params;

  if (!["admin", "manager"].includes(role)) {
    return res.status(400).json({ message: "Invalid role" });
  }

  try {
    const user = await User.findByIdAndUpdate(
      id,
      { role },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({
      message: `User promoted to ${role}`,
      user
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
