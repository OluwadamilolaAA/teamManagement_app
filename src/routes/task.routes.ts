import express from "express";
import { createTask, updateTaskStatus, getTasks, getTaskById, updateTask, deleteTask } from "../controllers/task.controller";
import { 
  addComment, 
  getCommentsByTask, 
  updateComment, 
  deleteComment 
} from "../controllers/comment.controller";
import { authenticate, authorize } from "../middlewares/auth.middleware";

const router = express.Router();

// Manager/Admin can create tasks
router.post("/", authenticate, authorize(["admin", "manager"]), createTask);

// Get all tasks (any authenticated user)
router.get("/", authenticate, getTasks);

// Get single task
router.get("/:id", authenticate, getTaskById);

// Update task details (admin/manager)
router.put("/:id", authenticate, authorize(["admin", "manager"]), updateTask);

// Update status (any authenticated user, e.g. assignee)
router.patch("/:id/status", authenticate, updateTaskStatus);

// Delete task (admin/manager)
router.delete("/:id", authenticate, authorize(["admin", "manager"]), deleteTask);

// Nested Comment routes (under tasks)
router.post("/:taskId/comments", authenticate, addComment);
router.get("/:taskId/comments", authenticate, getCommentsByTask);
router.patch("/:taskId/comments/:id", authenticate, updateComment);
router.delete("/:taskId/comments/:id", authenticate, deleteComment);

export default router;
