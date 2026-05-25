import { env } from "../config/env.js";
import { FallbackQueue } from "./fallbackQueue.js";

export const createExecutionQueue = async () => {
  if (!env.redisUrl) return new FallbackQueue();
  const { Queue } = await import("bullmq");
  const IORedis = (await import("ioredis")).default;
  return new Queue("workflow-executions", { connection: new IORedis(env.redisUrl) });
};
