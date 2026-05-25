import { isMemoryDb } from "../config/db.js";
import { Workflow } from "../models/Workflow.js";
import { memoryStore } from "./memoryStore.js";
import { generateWorkflowFromPrompt } from "./aiGenerationService.js";
import { notFound } from "../utils/errors.js";

const owns = (record, userId) => String(record.owner) === String(userId);

export const listWorkflows = async (userId) =>
  isMemoryDb()
    ? memoryStore.findMany("workflows", (workflow) => owns(workflow, userId))
    : Workflow.find({ owner: userId }).sort({ updatedAt: -1 });

export const createWorkflow = async (userId, payload) => {
  const document = { ...payload, owner: userId };
  return isMemoryDb() ? memoryStore.create("workflows", document) : Workflow.create(document);
};

export const getWorkflow = async (userId, id) => {
  const workflow = isMemoryDb()
    ? memoryStore.findOne("workflows", (record) => String(record._id) === String(id) && owns(record, userId))
    : await Workflow.findOne({ _id: id, owner: userId });
  if (!workflow) throw notFound("Workflow");
  return workflow;
};

export const updateWorkflow = async (userId, id, payload) => {
  await getWorkflow(userId, id);
  const patch = { ...payload, version: payload.version };
  return isMemoryDb()
    ? memoryStore.update("workflows", id, patch)
    : Workflow.findOneAndUpdate({ _id: id, owner: userId }, patch, { new: true });
};

export const deleteWorkflow = async (userId, id) => {
  await getWorkflow(userId, id);
  return isMemoryDb() ? memoryStore.delete("workflows", id) : Workflow.deleteOne({ _id: id, owner: userId });
};

export const duplicateWorkflow = async (userId, id) => {
  const workflow = await getWorkflow(userId, id);
  const clone = {
    name: `${workflow.name} Copy`,
    description: workflow.description,
    status: "draft",
    trigger: workflow.trigger,
    nodes: workflow.nodes,
    edges: workflow.edges,
    tags: workflow.tags,
    version: 1
  };
  return createWorkflow(userId, clone);
};

export const generateWorkflow = async (userId, prompt) => {
  const generated = await generateWorkflowFromPrompt(prompt);
  return { ...generated, owner: userId };
};

export const dashboardMetrics = async (userId) => {
  const workflows = await listWorkflows(userId);
  return {
    totalWorkflows: workflows.length,
    activeWorkflows: workflows.filter((workflow) => workflow.status === "active").length,
    successRate: 0,
    recentWorkflows: workflows.slice(0, 5)
  };
};
