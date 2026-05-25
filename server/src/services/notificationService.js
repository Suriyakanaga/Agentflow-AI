import { isMemoryDb } from "../config/db.js";
import { Notification } from "../models/Notification.js";
import { memoryStore } from "./memoryStore.js";

export const listNotifications = async (userId) =>
  isMemoryDb()
    ? memoryStore.findMany("notifications", (notification) => String(notification.owner) === String(userId))
    : Notification.find({ owner: userId }).sort({ createdAt: -1 });
