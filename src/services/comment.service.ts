import { Comment, IComment } from "../models/comment.schema";
import { Types } from "mongoose";

export const commentService = {
  async createComment(
    data: Pick<IComment, "content" | "task"> & { taskId?: string },
    userId?: string | Types.ObjectId
  ): Promise<IComment> {
    const comment = new Comment({
      content: data.content,
      task: data.taskId ?? data.task,
      author: userId,
    });
    return await comment.save();
  },

  async getComments(): Promise<IComment[]> {
    return Comment.find().populate("author", "username email").populate("task", "title");
  },

  async getCommentById(id: string): Promise<IComment | null> {
    return Comment.findById(id).populate("author", "username email").populate("task", "title");
  },

  async updateComment(id: string, data: Partial<IComment>): Promise<IComment | null> {
    return Comment.findByIdAndUpdate(id, { content: data.content }, { new: true });
  },

  async deleteComment(id: string): Promise<IComment | null> {
    return Comment.findByIdAndDelete(id);
  },
};
