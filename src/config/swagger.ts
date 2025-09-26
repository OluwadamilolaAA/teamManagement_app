import { Express } from "express";
import swaggerUi from "swagger-ui-express";
import swaggerJSDoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "Team & Task Management API",
      version: "1.0.0",
      description: "API for managing users, teams, tasks, and comments",
    },
    servers: [
      {
        url: "http://localhost:5000/api", // your base URL
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      schemas: {
        User: {
          type: "object",
          properties: {
            _id: { type: "string" },
            name: { type: "string" },
            email: { type: "string" },
            role: { type: "string", enum: ["user", "manager", "admin"] },
          },
        },
        Team: {
          type: "object",
          properties: {
            _id: { type: "string" },
            name: { type: "string" },
            members: { type: "array", items: { $ref: "#/components/schemas/User" } },
          },
        },
        Task: {
          type: "object",
          properties: {
            _id: { type: "string" },
            title: { type: "string" },
            status: { type: "string", enum: ["todo", "in-progress", "done"] },
            priority: { type: "string", enum: ["low", "medium", "high"] },
            assignee: { $ref: "#/components/schemas/User" },
          },
        },
        Comment: {
          type: "object",
          properties: {
            _id: { type: "string" },
            text: { type: "string" },
            author: { $ref: "#/components/schemas/User" },
          },
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: ["./src/routes/*.ts"], // Path to route files with Swagger comments
};

// Generate swagger spec
export const swaggerSpec = swaggerJSDoc(options);

// Setup Swagger middleware
export const setupSwagger = (app: Express) => {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
};