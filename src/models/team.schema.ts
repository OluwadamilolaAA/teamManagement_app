import { Schema, model, models, Document } from "mongoose";

// Team interface (TypeScript)
export interface ITeam extends Document {
  name: string;
  description?: string;
  members: Schema.Types.ObjectId[]; // Users in the team
  createdBy: Schema.Types.ObjectId; // The User who created this team
}

// Mongoose Schema for Team
const teamSchema = new Schema<ITeam>(
  {
    name: {
      type: String,
      required: true,
      unique: true, // No two teams can have the same name
      trim: true,
    },
    description: {
      type: String,
      default: "", // Optional
    },
    members: [
      {
        type: Schema.Types.ObjectId,
        ref: "User", // References User model
      },
    ],
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User", // The creator (usually admin/manager)
      required: true,
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt automatically
    versionKey: false,
  }
);

// Export Team model
export const Team = models.Team || model<ITeam>("Team", teamSchema);
