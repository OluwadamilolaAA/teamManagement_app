import { Schema, model, Document, Types } from "mongoose";
import { IUser } from "./user.schema";
import { ITeam } from "./team.schema";

export type TaskStatus = "pending" | "in-progress" | "done";
export type TaskPriority = "low" | "medium" | "high";

export interface ITask extends Document {
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  assignedTo: (Types.ObjectId | IUser)[];
  team: Types.ObjectId | ITeam;
  dueDate?: Date;
  createdBy: Types.ObjectId | IUser;
  createdAt: Date;
  updatedAt: Date;
  assignedType: "user" | "team"; 
}

const taskSchema = new Schema<ITask>(
  {
    title: { 
        type: String, 
        required: true, 
        trim: true 
    },
    description: { 
        type: String 
    },
    status: { 
        type: String, 
        enum: ["pending", "in-progress", "done"], 
        default: "pending" 
    },
    priority: { 
        type: String, 
        enum: ["low", "medium", "high"], 
        default: "medium" 
    },
    assignedTo: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
      },
    ],
    team: { 
        type: Schema.Types.ObjectId, 
        ref: "Team", 
        required: true 
    },
    dueDate: { 
        type: Date 
    },
    createdBy: { 
        type: Schema.Types.ObjectId, 
        ref: "User", 
        required: true 
    },
    assignedType: {
      type: String,
      enum: ["user", "team"],
      default: "user",
    },
  },
  { timestamps: true }
);

export const Task = model<ITask>("Task", taskSchema);
