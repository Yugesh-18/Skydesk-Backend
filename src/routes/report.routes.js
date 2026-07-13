import { Router } from "express";
import { createReport } from "../controllers/report.controller.js";
import validate from "../middlewares/validate.middleware.js";
import reportLimiter from "../middlewares/rateLimit.middleware.js";
import reportSchema from "../schemas/report.schema.js";

const router = Router();

router.post("/", reportLimiter, validate(reportSchema), createReport);

export default router;
