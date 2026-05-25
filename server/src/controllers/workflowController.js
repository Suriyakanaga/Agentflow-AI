import { asyncHandler } from "../utils/asyncHandler.js";
import {
  createWorkflow,
  dashboardMetrics,
  deleteWorkflow,
  duplicateWorkflow,
  generateWorkflow,
  getWorkflow,
  listWorkflows,
  updateWorkflow
} from "../services/workflowService.js";
import { createExecution } from "../services/executionService.js";

export const dashboard = asyncHandler(async (req, res) => {
  res.json({ success: true, data: await dashboardMetrics(req.user.id) });
});

export const index = asyncHandler(async (req, res) => {
  res.json({ success: true, data: await listWorkflows(req.user.id) });
});

export const create = asyncHandler(async (req, res) => {
  res.status(201).json({ success: true, data: await createWorkflow(req.user.id, req.body) });
});

export const generate = asyncHandler(async (req, res) => {
  res.json({ success: true, data: await generateWorkflow(req.user.id, req.body.prompt) });
});

export const show = asyncHandler(async (req, res) => {
  res.json({ success: true, data: await getWorkflow(req.user.id, req.params.id) });
});

export const update = asyncHandler(async (req, res) => {
  res.json({ success: true, data: await updateWorkflow(req.user.id, req.params.id, req.body) });
});

export const duplicate = asyncHandler(async (req, res) => {
  res.status(201).json({ success: true, data: await duplicateWorkflow(req.user.id, req.params.id) });
});

export const execute = asyncHandler(async (req, res) => {
  res.status(202).json({ success: true, data: await createExecution(req.user.id, req.params.id, req.body.input) });
});

export const destroy = asyncHandler(async (req, res) => {
  await deleteWorkflow(req.user.id, req.params.id);
  res.status(204).send();
});
