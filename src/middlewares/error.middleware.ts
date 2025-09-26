import { Request, Response, NextFunction } from "express";
import { AppError } from "../utils/error";

export const errorHandler = (err: AppError, _req: Request, res: Response, _next: NextFunction) => {
  console.error("Error:", err.message);

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
};
