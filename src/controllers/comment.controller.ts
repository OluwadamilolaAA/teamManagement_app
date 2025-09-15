import { Response } from "express";
import { Comment } from "../models/comment.schema";
import { AuthenticatedRequest } from "../middlewares/auth.middleware";

// Add a new comment
export const addComment = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { taskId } = req.params;
    const { content } = req.body;

    const comment = new Comment({
      content,
      task: taskId,
      author: req.user?.id,
    });

    await comment.save();
    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ message: "Error adding comment", error: err });
  }
};

// Get all comments for a task
export const getCommentsByTask = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { taskId } = req.params;

    const comments = await Comment.find({ task: taskId })
      .populate("author", "username email")
      .populate("task", "title");

    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: "Error fetching comments", error: err });
  }
};

// Update a comment (author only)
export const updateComment = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;

    const comment = await Comment.findById(id);
    if (!comment) return res.status(404).json({ message: "Comment not found" });

    if (comment.author.toString() !== req.user?.id) {
      return res.status(403).json({ message: "Not authorized to edit this comment" });
    }

    comment.content = req.body.content || comment.content;
    await comment.save();

    res.json(comment);
  } catch (err) {
    res.status(500).json({ message: "Error updating comment", error: err });
  }
};

// Delete a comment (author or admin)
export const deleteComment = async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { id } = req.params;

    const comment = await Comment.findById(id);
    if (!comment) return res.status(404).json({ message: "Comment not found" });

    if (comment.author.toString() !== req.user?.id && req.user?.role !== "admin") {
      return res.status(403).json({ message: "Not authorized to delete this comment" });
    }

    await comment.deleteOne();
    res.json({ message: "Comment deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting comment", error: err });
  }
};
