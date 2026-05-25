import express from "express";
import { login, me, register } from "../controllers/authController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { authRateLimit } from "../middleware/rateLimit.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { loginValidator, registerValidator } from "../validators/authValidators.js";

const router = express.Router();

router.post("/register", authRateLimit, registerValidator, validateRequest, register);
router.post("/login", authRateLimit, loginValidator, validateRequest, login);
router.get("/me", requireAuth, me);

export default router;
