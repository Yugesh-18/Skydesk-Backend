import { Router } from "express";

import {
  getAllReports,
  deleteReport,
  getStats,
} from "../controllers/report.controller.js";

const router = Router();

/*
|--------------------------------------------------------------------------
| GET DASHBOARD STATS
|--------------------------------------------------------------------------
*/
router.get("/stats", getStats);

/*
|--------------------------------------------------------------------------
| GET ALL REPORTS
|--------------------------------------------------------------------------
*/
router.get("/reports", getAllReports);

/*
|--------------------------------------------------------------------------
| DELETE REPORT
|--------------------------------------------------------------------------
*/
router.delete("/reports/:id", deleteReport);

export default router;
