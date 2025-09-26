import { Team, ITeam } from "../models/team.schema";
import { Types } from "mongoose";

export const createTeam = async (
  data: Partial<ITeam>,
  userId?: string | Types.ObjectId
): Promise<ITeam> => {
  const team = new Team({ ...data, createdBy: userId });
  return await team.save();
};

export const getTeams = async (): Promise<ITeam[]> => {
  return Team.find().populate("members", "username email");
};

export const getTeamById = async (id: string): Promise<ITeam | null> => {
  return Team.findById(id).populate("members", "username email");
};

export const updateTeam = async (id: string, data: Partial<ITeam>): Promise<ITeam | null> => {
  return Team.findByIdAndUpdate(id, data, { new: true });
};

export const deleteTeam = async (id: string): Promise<ITeam | null> => {
  return Team.findByIdAndDelete(id);
};

export const addMember = async (
  teamId: string,
  userId: string | Types.ObjectId
): Promise<ITeam | null> => {
  return Team.findByIdAndUpdate(teamId, { $addToSet: { members: userId } }, { new: true });
};

export const removeMember = async (
  teamId: string,
  userId: string | Types.ObjectId
): Promise<ITeam | null> => {
  return Team.findByIdAndUpdate(teamId, { $pull: { members: userId } }, { new: true });
};
