// src/routes/task.routes.ts
import express from "express";
import { body, param } from "express-validator";
import { authenticate, authorize } from "../middlewares/auth.middleware";
import { validate } from "../middlewares/validate.middleware";
import * as taskController from "../controllers/task.controller";
import * as commentController from "../controllers/comment.controller";

const router = express.Router();


// Manager/Admin can create tasks
router.post(
  "/",
  authenticate,
  authorize(["admin", "manager"]),
  [
    body("title").notEmpty().withMessage("Title is required"),
    body("status").optional().isIn(["todo", "in-progress", "done"]).withMessage("Invalid status"),
    body("priority").optional().isIn(["low", "medium", "high"]).withMessage("Invalid priority"),
    validate,
  ],
  taskController.createTask
);

// Get all tasks (any authenticated user)
router.get("/", authenticate, taskController.getTasks);

// Get single task
router.get(
  "/:id",
  authenticate,
  [param("id").isMongoId().withMessage("Invalid task ID"), validate],
  taskController.getTaskById
);

// Update task details (admin/manager)
router.put(
  "/:id",
  authenticate,
  authorize(["admin", "manager"]),
  [
    param("id").isMongoId().withMessage("Invalid task ID"),
    body("title").optional().notEmpty().withMessage("Title cannot be empty"),
    body("status").optional().isIn(["todo", "in-progress", "done"]).withMessage("Invalid status"),
    body("priority").optional().isIn(["low", "medium", "high"]).withMessage("Invalid priority"),
    validate,
  ],
  taskController.updateTask
);

// Update status (any authenticated user, e.g., assignee)
router.patch(
  "/:id/status",
  authenticate,
  [
    param("id").isMongoId().withMessage("Invalid task ID"),
    body("status").notEmpty().isIn(["todo", "in-progress", "done"]).withMessage("Invalid status"),
    validate,
  ],
  taskController.updateTaskStatus
);

// Delete task (admin/manager)
router.delete(
  "/:id",
  authenticate,
  authorize(["admin", "manager"]),
  [param("id").isMongoId().withMessage("Invalid task ID"), validate],
  taskController.deleteTask
);

/**
 * NESTED COMMENT ROUTES (under tasks)
 */
router.post(
  "/:taskId/comments",
  authenticate,
  [
    param("taskId").isMongoId().withMessage("Invalid task ID"),
    body("text").notEmpty().withMessage("Comment text is required"),
    validate,
  ],
  commentController.createComment
);

router.get(
  "/:taskId/comments",
  authenticate,
  [param("taskId").isMongoId().withMessage("Invalid task ID"), validate],
  commentController.getComments
);

router.patch(
  "/:taskId/comments/:id",
  authenticate,
  [
    param("taskId").isMongoId().withMessage("Invalid task ID"),
    param("id").isMongoId().withMessage("Invalid comment ID"),
    body("text").notEmpty().withMessage("Comment text is required"),
    validate,
  ],
  commentController.updateComment
);

router.delete(
  "/:taskId/comments/:id",
  authenticate,
  [
    param("taskId").isMongoId().withMessage("Invalid task ID"),
    param("id").isMongoId().withMessage("Invalid comment ID"),
    validate,
  ],
  commentController.deleteComment
);

export default router;
