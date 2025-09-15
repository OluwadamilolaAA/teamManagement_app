// controllers/task.controller.ts
import { Request, Response } from "express";
import { Task } from "../models/task.schema";
import { Team } from "../models/team.schema";
import { AuthenticatedRequest } from "../middlewares/auth.middleware";

export const createTask = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { title, description, priority, assignedTo, team, dueDate, assignedType } = req.body;

    let assignedUsers = [];

    // check if assignedType is "team"
    if (assignedType === "team") {
      const teamDoc = await Team.findById(team).populate("members", "_id");
      if (!teamDoc) {
        return res.status(404).json({ message: "Team not found" });
      }
      // take all user IDs from the team
      assignedUsers = teamDoc.members.map((member: any) => member._id);
    } else {
      // assignedType = "user" → use the provided user ID(s)
      assignedUsers = Array.isArray(assignedTo) ? assignedTo : [assignedTo];
    }

    const task = new Task({
      title,
      description,
      priority,
      assignedTo : assignedUsers,
      team,
      dueDate,
      createdBy: req.user?.id,
      assignedType
    });
    await task.save();
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: "Error creating task", error: err });
  }
};

// Get all tasks
export const getTasks = async (_req: AuthenticatedRequest, res: Response) => {
  try {
    const tasks = await Task.find()
      .populate("assignedTo", "username email")
      .populate("team", "name");
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Error fetching tasks", error: err });
  }
};

// Get single task
export const getTaskById = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate("assignedTo", "username email")
      .populate("team", "name");
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: "Error fetching task", error: err });
  }
};

// Update task details
export const updateTask = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: "Error updating task", error: err });
  }
};


export const updateTaskStatus = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: "Error updating task", error: err });
  }
};

// Delete task
export const deleteTask = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json({ message: "Task deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting task", error: err });
  }
};
