import compression from "compression";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { env, isProduction } from "./config/env.js";
import authRoutes from "./routes/authRoutes.js";
import executionRoutes from "./routes/executionRoutes.js";
import healthRoutes from "./routes/healthRoutes.js";
import integrationRoutes from "./routes/integrationRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import workflowRoutes from "./routes/workflowRoutes.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";

const allowedOrigins = new Set([
  env.clientUrl,
  "http://localhost:3000",
  "http://127.0.0.1:3000"
]);

export const createApp = () => {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || allowedOrigins.has(origin)) {
          callback(null, true);
          return;
        }

        callback(new Error(`CORS blocked origin: ${origin}`));
      },
      credentials: true
    })
  );
  app.use(compression());
  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ extended: true }));
  app.use(morgan(isProduction ? "combined" : "dev"));

  app.use("/api/health", healthRoutes);
  app.use("/api/auth", authRoutes);
  app.use("/api/workflows", workflowRoutes);
  app.use("/api/executions", executionRoutes);
  app.use("/api/integrations", integrationRoutes);
  app.use("/api/notifications", notificationRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};
