import Report from "../models/Report.js";
import logger from "../utils/logger.js";

/**
 * @desc    Create Report
 * @route   POST /api/reports
 */
export const createReport = async (req, res, next) => {
  try {
    const report = await Report.create(req.body);

    logger.info(`New report submitted by ${report.email} (${report.flightNumber})`);

    res.status(201).json({
      success: true,
      message: "Report submitted successfully.",
      data: report,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get All Reports
 * @route   GET /api/admin/reports
 */
export const getAllReports = async (req, res, next) => {
  try {
    const reports = await Report.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: reports.length,
      data: reports,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete Report
 * @route   DELETE /api/admin/reports/:id
 */
export const deleteReport = async (req, res, next) => {
  try {
    const report = await Report.findByIdAndDelete(req.params.id);

    if (!report) {
      return res.status(404).json({
        success: false,
        message: "Report not found.",
      });
    }

    logger.info(`Report deleted : ${req.params.id}`);

    res.status(200).json({
      success: true,
      message: "Report deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get Dashboard Analytics
 * @route   GET /api/admin/stats
 */
export const getStats = async (req, res, next) => {
  try {
    const [totals, byCategory, byDay] = await Promise.all([
      Report.aggregate([
        {
          $group: {
            _id: null,
            count: { $sum: 1 },
            avgRating: { $avg: "$rating" },
          },
        },
      ]),

      Report.aggregate([
        {
          $group: {
            _id: "$category",
            count: { $sum: 1 },
          },
        },
        { $sort: { count: -1 } },
      ]),

      Report.aggregate([
        {
          $group: {
            _id: {
              $dateToString: { format: "%Y-%m-%d", date: "$createdAt" },
            },
            count: { $sum: 1 },
            avgRating: { $avg: "$rating" },
          },
        },
        { $sort: { _id: 1 } },
        { $limit: 30 },
      ]),
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalReports: totals[0]?.count || 0,
        averageRating: totals[0] ? Number(totals[0].avgRating.toFixed(2)) : 0,
        byCategory: byCategory.map((c) => ({ category: c._id, count: c.count })),
        byDay: byDay.map((d) => ({
          date: d._id,
          count: d.count,
          avgRating: Number(d.avgRating.toFixed(2)),
        })),
      },
    });
  } catch (error) {
    next(error);
  }
};
