import { asyncHandler } from "../utils/asyncHandler.js";
import { getExecution, listExecutions, timeline, updateExecutionStatus } from "../services/executionService.js";

export const index = asyncHandler(async (req, res) => {
  res.json({ success: true, data: await listExecutions(req.user.id) });
});

export const show = asyncHandler(async (req, res) => {
  res.json({ success: true, data: await getExecution(req.user.id, req.params.id) });
});

export const showTimeline = asyncHandler(async (req, res) => {
  res.json({ success: true, data: await timeline(req.user.id, req.params.id) });
});

export const pause = asyncHandler(async (req, res) => {
  res.json({ success: true, data: await updateExecutionStatus(req.user.id, req.params.id, "PAUSED") });
});

export const resume = asyncHandler(async (req, res) => {
  res.json({ success: true, data: await updateExecutionStatus(req.user.id, req.params.id, "RUNNING") });
});

export const cancel = asyncHandler(async (req, res) => {
  res.json({ success: true, data: await updateExecutionStatus(req.user.id, req.params.id, "CANCELLED") });
});
