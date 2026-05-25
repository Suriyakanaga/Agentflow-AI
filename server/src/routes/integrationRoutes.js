import express from "express";
import { callback, error, index, start, status, upsert } from "../controllers/integrationController.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/oauth/error", error);
router.get("/oauth/:provider/callback", callback);
router.use(requireAuth);
router.get("/", index);
router.get("/status", status);
router.get("/oauth/:provider/start", start);
router.post("/", upsert);

export default router;
