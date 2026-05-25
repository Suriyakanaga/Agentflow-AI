import { isMemoryDb } from "../config/db.js";
import { getIo } from "../config/socket.js";
import { Execution } from "../models/Execution.js";
import { ExecutionLog } from "../models/ExecutionLog.js";
import { getWorkflow } from "./workflowService.js";
import { memoryStore } from "./memoryStore.js";

const persistLog = async (log) =>
  isMemoryDb() ? memoryStore.create("executionLogs", log) : ExecutionLog.create(log);

export const listExecutions = async (userId) =>
  isMemoryDb()
    ? memoryStore.findMany("executions", (execution) => String(execution.owner) === String(userId))
    : Execution.find({ owner: userId }).sort({ createdAt: -1 });

export const getExecution = async (userId, id) =>
  isMemoryDb()
    ? memoryStore.findOne("executions", (execution) => String(execution._id) === String(id) && String(execution.owner) === String(userId))
    : Execution.findOne({ _id: id, owner: userId });

export const timeline = async (userId, id) => {
  const execution = await getExecution(userId, id);
  if (!execution) return [];
  return isMemoryDb()
    ? memoryStore.findMany("executionLogs", (log) => String(log.execution) === String(id))
    : ExecutionLog.find({ execution: id }).sort({ createdAt: 1 });
};

export const createExecution = async (userId, workflowId, input = {}) => {
  const workflow = await getWorkflow(userId, workflowId);
  const document = {
    workflow: workflow._id,
    owner: userId,
    workflowSnapshot: workflow,
    status: "PENDING",
    input,
    retryCount: 0
  };
  const execution = isMemoryDb() ? memoryStore.create("executions", document) : await Execution.create(document);
  await emitExecutionLog(execution, "planner", "info", "execution.created", "Execution queued for orchestration");
  return execution;
};

export const updateExecutionStatus = async (userId, id, status) => {
  const execution = await getExecution(userId, id);
  if (!execution) return null;
  const updated = isMemoryDb()
    ? memoryStore.update("executions", id, { status })
    : await Execution.findOneAndUpdate({ _id: id, owner: userId }, { status }, { new: true });
  await emitExecutionLog(updated, "monitoring", "info", `execution.${status.toLowerCase()}`, `Execution marked ${status}`);
  return updated;
};

export const emitExecutionLog = async (execution, agent, level, eventType, message, metadata = {}) => {
  const log = await persistLog({
    execution: execution._id,
    workflow: execution.workflow,
    agent,
    level,
    eventType,
    message,
    metadata
  });
  getIo()?.to(`execution:${execution._id}`).emit("execution:event", log);
  return log;
};
