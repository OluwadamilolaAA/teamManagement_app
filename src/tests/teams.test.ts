import mongoose from "mongoose";
import request from "supertest";
import bcrypt from "bcryptjs";
import app from "../index"; // your Express app
import { User } from "../models/user.schema";
import { Team } from "../models/team.schema";

jest.setTimeout(60000); // Increase timeout to 60 seconds for slow hooks

let adminToken: string;
let managerToken: string;
let memberToken: string;
let teamId: string;

const saltRounds = 10;

beforeAll(async () => {
    
  await mongoose.connect(process.env.MONGO_URL as string);

  // Clear previous data
  await User.deleteMany({});
  await Team.deleteMany({});

  // Create users with hashed passwords
  const adminPassword = await bcrypt.hash("adminpass", saltRounds);
  await User.create({
    name: "Admin User",
    email: "admin@example.com",
    password: adminPassword,
    role: "admin",
  });

  const managerPassword = await bcrypt.hash("managerpass", saltRounds);
  await User.create({
    name: "Manager User",
    email: "manager@example.com",
    password: managerPassword,
    role: "manager",
  });

  const memberPassword = await bcrypt.hash("memberpass", saltRounds);
  await User.create({
    name: "Member User",
    email: "member@example.com",
    password: memberPassword,
    role: "member",
  });

  // Login users to get tokens
  const adminRes = await request(app)
    .post("/api/users/login")
    .send({ email: "admin@example.com", password: "adminpass" });
  adminToken = adminRes.body.token;

  const managerRes = await request(app)
    .post("/api/users/login")
    .send({ email: "manager@example.com", password: "managerpass" });
  managerToken = managerRes.body.token;

  const memberRes = await request(app)
    .post("/api/users/login")
    .send({ email: "member@example.com", password: "memberpass" });
  memberToken = memberRes.body.token;
});

afterAll(async () => {
  try {
    await mongoose.connection.dropDatabase();
  } catch (err) {
    console.warn("Database already disconnected:", (err as Error).message);
  }
  await mongoose.disconnect(); // Properly close connections
});

describe("Teams API", () => {
  test("should create a team (admin)", async () => {
    const res = await request(app)
      .post("/api/teams")
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ name: "Team Alpha" });

    expect(res.status).toBe(201);
    expect(res.body.name).toBe("Team Alpha");
    teamId = res.body._id;
  });

  test("should not allow member role to create a team", async () => {
    const res = await request(app)
      .post("/api/teams")
      .set("Authorization", `Bearer ${memberToken}`)
      .send({ name: "Team Beta" });

    expect(res.status).toBe(403);
  });

  test("should fetch all teams", async () => {
    const res = await request(app)
      .get("/api/teams")
      .set("Authorization", `Bearer ${adminToken}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  test("should update a team (manager)", async () => {
    const res = await request(app)
      .put(`/api/teams/${teamId}`)
      .set("Authorization", `Bearer ${managerToken}`)
      .send({ name: "Team Alpha Updated" });

    expect(res.status).toBe(200);
    expect(res.body.name).toBe("Team Alpha Updated");
  });

  test("should add a member to team (admin)", async () => {
    const member = await User.findOne({ email: "member@example.com" });
    const res = await request(app)
      .post(`/api/teams/${teamId}/members`)
      .set("Authorization", `Bearer ${adminToken}`)
      .send({ userId: member!._id });

    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Member added successfully");
    expect(res.body.team.members).toContain(member!._id.toString());
  });

  test("should remove a member from team (manager)", async () => {
    const member = await User.findOne({ email: "member@example.com" });
    const res = await request(app)
      .delete(`/api/teams/${teamId}/members/${member!._id}`)
      .set("Authorization", `Bearer ${managerToken}`);

    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Member removed successfully");
  });

  test("should delete a team (admin)", async () => {
    const res = await request(app)
      .delete(`/api/teams/${teamId}`)
      .set("Authorization", `Bearer ${adminToken}`);

    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Team deleted successfully");
  });
});
