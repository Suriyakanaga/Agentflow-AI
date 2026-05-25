import dns from "node:dns";
import mongoose from "mongoose";
import { env } from "./env.js";

let usingMemoryFallback = false;
let dnsConfigured = false;

const configureDns = () => {
  if (dnsConfigured || !env.dnsServers.length) return;

  dns.setDefaultResultOrder("ipv4first");
  dns.setServers(env.dnsServers);
  dnsConfigured = true;
};

export const connectDb = async () => {
  if (!env.mongoUri) {
    usingMemoryFallback = true;
    return { connected: false, fallback: "memory", reason: "MONGODB_URI not configured" };
  }

  try {
    configureDns();
    await mongoose.connect(env.mongoUri);
    return { connected: true, fallback: null };
  } catch (error) {
    usingMemoryFallback = true;
    return { connected: false, fallback: "memory", reason: error.message };
  }
};

export const isMemoryDb = () => usingMemoryFallback;
