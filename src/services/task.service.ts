import { Task, ITask } from "../models/task.schema";
import { Types } from "mongoose";

export const taskService = {
  async createTask(data: Partial<ITask>, userId?: string | Types.ObjectId): Promise<ITask> {
    const task = new Task({ ...data, createdBy: userId });
    return await task.save();
  },

  async getTasks(): Promise<ITask[]> {
    return Task.find().populate("assignedTo", "username email").populate("team", "name");
  },

  async getTaskById(id: string): Promise<ITask | null> {
    return Task.findById(id).populate("assignedTo", "username email").populate("team", "name");
  },

  async updateTask(id: string, data: Partial<ITask>): Promise<ITask | null> {
    return Task.findByIdAndUpdate(id, data, { new: true });
  },

  async updateTaskStatus(id: string, status: ITask["status"]): Promise<ITask | null> {
    return Task.findByIdAndUpdate(id, { status }, { new: true });
  },

  async deleteTask(id: string): Promise<ITask | null> {
    return Task.findByIdAndDelete(id);
  },
};
