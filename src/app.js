import express from "express";
import cors from "cors";

import bookingRoutes from "./routes/booking.routes.js";
import revenueRoutes from "./routes/revenue.routes.js";

const app = express(); // ✅ app must be created FIRST

app.use(cors());
app.use(express.json());

// routes
app.use("/api/bookings", bookingRoutes);
app.use("/api/revenue", revenueRoutes);

app.get("/", (req, res) => {
  res.send("Hoora Analytics API is running");
});

export default app;
