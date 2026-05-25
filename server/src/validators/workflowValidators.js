import { body, param } from "express-validator";

export const workflowIdValidator = [param("id").notEmpty().withMessage("Workflow id is required")];

export const createWorkflowValidator = [
  body("name").trim().isLength({ min: 2 }).withMessage("Workflow name is required"),
  body("nodes").optional().isArray().withMessage("Nodes must be an array"),
  body("edges").optional().isArray().withMessage("Edges must be an array")
];

export const generateWorkflowValidator = [
  body("prompt").trim().isLength({ min: 5 }).withMessage("Prompt must be at least 5 characters")
];
