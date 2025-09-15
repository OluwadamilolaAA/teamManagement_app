import { Schema, model, Document, Types } from "mongoose";
import { IUser } from "./user.schema";
import { ITask } from "./task.schema";

export interface IComment extends Document {
  content: string;
  task: Types.ObjectId | ITask;
  author: Types.ObjectId | IUser;
  createdAt: Date;
  updatedAt: Date;
}

const commentSchema = new Schema<IComment>(
  {
    content: { 
        type: String, 
        required: true, 
        trim: true 
    },
    task: { 
        type: Schema.Types.ObjectId, 
        ref: "Task", 
        required: true 
    },
    author: { 
        type: Schema.Types.ObjectId, 
        ref: "User", 
        required: true 
    },
  },
  { timestamps: true }
);

export const Comment = model<IComment>("Comment", commentSchema);
