import express from "express";
import { fetchRevenueDetails } from "../services/revenue.service.js";
import { normalizeRevenue } from "../utils/normalizeRevenue.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { startDate, endDate, city } = req.query;

    if (!startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: "startDate and endDate are required"
      });
    }

    const rawData = await fetchRevenueDetails({
      startDate,
      endDate,
      city
    });

    const normalized = normalizeRevenue(rawData);

    res.json({
      success: true,
      data: normalized
    });
  } catch (error) {
    console.error(error?.response?.data || error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch revenue details"
    });
  }
});

export default router;
