import express from "express";
import {
  create,
  dashboard,
  destroy,
  duplicate,
  execute,
  generate,
  index,
  show,
  update
} from "../controllers/workflowController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validateRequest.js";
import {
  createWorkflowValidator,
  generateWorkflowValidator,
  workflowIdValidator
} from "../validators/workflowValidators.js";

const router = express.Router();

router.use(requireAuth);
router.get("/dashboard", dashboard);
router.get("/", index);
router.post("/", createWorkflowValidator, validateRequest, create);
router.post("/generate", generateWorkflowValidator, validateRequest, generate);
router.get("/:id", workflowIdValidator, validateRequest, show);
router.put("/:id", workflowIdValidator, validateRequest, update);
router.post("/:id/duplicate", workflowIdValidator, validateRequest, duplicate);
router.post("/:id/execute", workflowIdValidator, validateRequest, execute);
router.delete("/:id", workflowIdValidator, validateRequest, destroy);

export default router;
