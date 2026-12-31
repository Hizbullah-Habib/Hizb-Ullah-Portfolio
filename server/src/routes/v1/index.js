import { Router } from "express";

import healthRoutes from "../health.routes.js";
import { createContactRouter } from "./contact.routes.js";

export const createV1Router = (emailService) => {
  const router = Router();

  router.use("/health", healthRoutes);
  router.use("/contact", createContactRouter(emailService));

  return router;
};

export default createV1Router();
