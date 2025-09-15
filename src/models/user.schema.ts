import { Schema, model, models, Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: "member" | "admin" | "manager";
  is_active: boolean;
  createdBy: Schema.Types.ObjectId;
  teams: Schema.Types.ObjectId[];
  tasks: Schema.Types.ObjectId[];
  comments: Schema.Types.ObjectId[];
}

const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please provide a valid email address"],
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
      select: false, // password will not be returned by default
    },
    role: {
      type: String,
      enum: ["member", "admin", "manager"],
      default: "member",
    },
    is_active: {
      type: Boolean,
      default: true,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: false,
    },
    teams: [
      {
        type: Schema.Types.ObjectId,
        ref: "TeamMember", //  TeamMember collection
      },
    ],
    tasks: [
      {
        type: Schema.Types.ObjectId,
        ref: "Task", // Task collection
      },
    ],
    comments: [
      {
        type: Schema.Types.ObjectId,
        ref: "Comment", // Comment collection
      },
    ],
  },

  {
    timestamps: true,
    versionKey: false,
  }
);

export const User = models.User || model<IUser>("User", userSchema);
