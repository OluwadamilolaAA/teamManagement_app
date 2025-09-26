import { User } from "../models/user.schema";
import { AppError } from "../utils/error";

// Service functions for admin operations
export const adminService = {
  getUsers: async () => {
    return await User.find().select("-password");
  },

  getUserById: async (id: string) => {
    return await User.findById(id).select("-password");
  },

  promoteUser: async (id: string, role: string) => {
    if (!["admin", "manager"].includes(role)) {
      throw new AppError("Invalid role", 400);
    }

    const user = await User.findByIdAndUpdate(id, { role }, { new: true });

    if (!user) {
      throw new AppError("User not found", 404);
    }

    return user;
  },
};
