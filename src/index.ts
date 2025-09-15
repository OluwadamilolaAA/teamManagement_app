import dotenv from "dotenv";
dotenv.config();

import express from "express";
import connectDB from "./config/db";
import cors from "cors";
import morgan from "morgan";

import userRoutes from "./routes/user.routes";
import adminRoutes from "./routes/admin.routes";
import teamRoutes from "./routes/team.routes";
import taskRoutes from "./routes/task.routes";

const app = express();

connectDB()

const PORT = process.env.PORT || 3500;

app.use(morgan("dev"));
app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => {
  res.send("Hello from TypeScript backend!");
});

// Routes
app.use("/api/users", userRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/teams", teamRoutes);
app.use("/api/tasks", taskRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});