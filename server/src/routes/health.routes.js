import { Router } from "express";
import { successResponse } from "../utils/api-response.js";

const router = Router();

router.get("/", (req, res) => {
  return successResponse(res, {
    statusCode: 200,
    message: "Portfolio API is running.",
    data: {
      environment: process.env.NODE_ENV || "development",
      timestamp: new Date().toISOString(),
    },
  });
});

export default router;
