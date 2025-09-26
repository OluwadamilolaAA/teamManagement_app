import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "../models/user.schema";

const JWT_SECRET = process.env.JWT_SECRET!;

export async function register(data: { name: string; email: string; password: string }) {
  const existingUser = await User.findOne({ email: data.email });
  if (existingUser) throw new Error("User already exists");

  const hashedPassword = await bcrypt.hash(data.password, 10);

  const user = new User({
    name: data.name,
    email: data.email,
    password: hashedPassword,
    role: "member", // default role
  });

  return await user.save();
}

export async function login(email: string, password: string) {
  const user = await User.findOne({ email }).select("+password");
  if (!user) throw new Error("User not found");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error("Invalid password");

  return jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: "1d" });
}

export async function updateProfile(userId: string, data: { name?: string; password?: string }) {
  const user = await User.findById(userId).select("+password");
  if (!user) throw new Error("User not found");

  if (data.name) user.name = data.name;
  if (data.password) user.password = await bcrypt.hash(data.password, 10);

  const updatedUser =  await user.save();

  const userObj = updatedUser.toObject();
  delete userObj.password;

  return userObj;
}
