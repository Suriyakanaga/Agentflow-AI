import express from "express";
import { env } from "../config/env.js";
import { isMemoryDb } from "../config/db.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    success: true,
    data: {
      status: "ok",
      service: "agentflow-ai-api",
      uptime: process.uptime(),
      environment: env.nodeEnv,
      database: isMemoryDb() ? "memory-fallback" : "mongodb",
      timestamp: new Date().toISOString()
    }
  });
});

export default router;
