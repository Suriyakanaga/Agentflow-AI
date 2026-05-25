import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { isMemoryDb } from "../config/db.js";
import { User } from "../models/User.js";
import { memoryStore } from "./memoryStore.js";
import { AppError } from "../utils/errors.js";

const publicUser = (user) => ({
  id: String(user._id),
  name: user.name,
  email: user.email,
  role: user.role,
  lastLoginAt: user.lastLoginAt,
  createdAt: user.createdAt
});

const signToken = (user) =>
  jwt.sign({ sub: String(user._id), role: user.role }, env.jwtSecret, { expiresIn: "7d" });

export const registerUser = async ({ name, email, password, role = "operator" }) => {
  const normalizedEmail = email.toLowerCase();
  const existing = isMemoryDb()
    ? memoryStore.findOne("users", (user) => user.email === normalizedEmail)
    : await User.findOne({ email: normalizedEmail });

  if (existing) {
    throw new AppError("An account with this email already exists", 409, "EMAIL_IN_USE");
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  const user = isMemoryDb()
    ? memoryStore.create("users", { name, email: normalizedEmail, password: hashedPassword, role })
    : await User.create({ name, email: normalizedEmail, password: hashedPassword, role });

  const token = signToken(user);
  return { token, user: publicUser(user) };
};

export const loginUser = async ({ email, password }) => {
  const normalizedEmail = email.toLowerCase();
  const user = isMemoryDb()
    ? memoryStore.findOne("users", (record) => record.email === normalizedEmail)
    : await User.findOne({ email: normalizedEmail }).select("+password");

  if (!user) {
    throw new AppError("Invalid email or password", 401, "INVALID_CREDENTIALS");
  }

  const passwordMatches = await bcrypt.compare(password, user.password);
  if (!passwordMatches) {
    throw new AppError("Invalid email or password", 401, "INVALID_CREDENTIALS");
  }

  const lastLoginAt = new Date();
  const updatedUser = isMemoryDb()
    ? memoryStore.update("users", user._id, { lastLoginAt })
    : await User.findByIdAndUpdate(user._id, { lastLoginAt }, { new: true });

  const token = signToken(updatedUser);
  return { token, user: publicUser(updatedUser) };
};

export const getUserById = async (id) => {
  const user = isMemoryDb()
    ? memoryStore.findOne("users", (record) => String(record._id) === String(id))
    : await User.findById(id);

  return user ? publicUser(user) : null;
};

export const verifyToken = (token) => jwt.verify(token, env.jwtSecret);
