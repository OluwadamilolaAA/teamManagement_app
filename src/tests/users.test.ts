import request from "supertest";
import mongoose from "mongoose";
import app from "../index";
import { User } from "../models/user.schema";

jest.setTimeout(30000);

beforeAll(async () => {
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(process.env.MONGO_URL as string);
  }
  await mongoose.connection.asPromise();
});

beforeEach(async () => {
  await User.deleteMany({});
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe("User Routes", () => {
  it("should register a new user", async () => {
    const res = await request(app)
      .post("/api/users/register")
      .send({
        name: "Test User",
        email: "testuser@example.com",
        password: "password123",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.user).toHaveProperty("id");
    expect(res.body.user.email).toBe("testuser@example.com");
  });

  it("should login the user", async () => {
    // create user first
    await request(app).post("/api/users/register").send({
      name: "Login User",
      email: "loginuser@example.com",
      password: "password123",
    });

    const res = await request(app)
      .post("/api/users/login")
      .send({
        email: "loginuser@example.com",
        password: "password123",
      });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("token");
  });

  it("should update user profile", async () => {
    // register
    await request(app).post("/api/users/register").send({
      name: "Profile User",
      email: "profileuser@example.com",
      password: "password123",
    });

    // login
    const loginRes = await request(app).post("/api/users/login").send({
      email: "profileuser@example.com",
      password: "password123",
    });

    const token = loginRes.body.token;

    // update profile
    const res = await request(app)
      .put("/api/users/profile")
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "Updated User" });

    console.log("Update profile response:", res.body);
    expect(res.statusCode).toBe(200);
    expect(res.body.user.name).toBe("Updated User");
  });
});

describe("Placeholder", () => {
  it("should run a dummy test", () => {
    expect(true).toBe(true);
  });
});
