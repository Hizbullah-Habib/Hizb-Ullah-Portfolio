import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";

import { config } from "./config/env.js";
import healthRoutes from "./routes/health.routes.js";
import { createV1Router } from "./routes/v1/index.js";
import notFoundHandler from "./middleware/not-found.middleware.js";
import errorHandler from "./middleware/error.middleware.js";

export const createApp = ({ emailService } = {}) => {
  const app = express();

  app.use(helmet());

  app.use(
    cors({
      origin: (origin, callback) => {
        const isAllowedOrigin =
          !origin || config.clientUrls.includes(origin);

        callback(null, isAllowedOrigin);
      },
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
      allowedHeaders: ["Content-Type", "Authorization"],
    }),
  );

  app.use(express.json({ limit: "10kb" }));

  const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
      success: false,
      message: "Too many requests. Please try again later.",
    },
  });

  app.use("/api", apiLimiter);

  app.use("/api/health", healthRoutes);
  app.use("/api/v1", createV1Router(emailService));

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};

const app = createApp();

export default app;
