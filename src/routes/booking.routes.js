import express from "express";
import { fetchBookingHistory } from "../services/booking.service.js";
import { normalizeBookings } from "../utils/normalizeBooking.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const { city, limit, skip } = req.query;

    const rawData = await fetchBookingHistory({
      city,
      limit,
      skip
    });

    const normalized = normalizeBookings(rawData);

    res.json({
      success: true,
      count: normalized.length,
      data: normalized
    });
  } catch (error) {
  console.error("❌ Hoora API Error");

  if (error.response) {
    console.error("Status:", error.response.status);
    console.error("Data:", error.response.data);
    console.error("Headers:", error.response.headers);
  } else {
    console.error("Message:", error.message);
  }

  res.status(500).json({
    success: false,
    message: "Failed to fetch booking history",
    debug: error.response?.data || error.message
  });
}

});

export default router;
