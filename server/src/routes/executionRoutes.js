import express from "express";
import { cancel, index, pause, resume, show, showTimeline } from "../controllers/executionController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(requireAuth);
router.get("/", index);
router.get("/:id", show);
router.get("/:id/timeline", showTimeline);
router.post("/:id/pause", pause);
router.post("/:id/resume", resume);
router.post("/:id/cancel", cancel);

export default router;
