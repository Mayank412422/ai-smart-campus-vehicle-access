import express from "express";
import { VehicleEntry } from "../models/VehicleEntry.js";
import { authRequired } from "../middleware/auth.js";

const router = express.Router();

// GET /api/stats
router.get("/", authRequired, async (req, res, next) => {
  try {
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const [
      todayCount,
      totalCount,
      allowedCount,
      deniedCount,
      unknownCount
    ] = await Promise.all([
      VehicleEntry.countDocuments({ entryTime: { $gte: startOfToday } }),
      VehicleEntry.countDocuments(),
      VehicleEntry.countDocuments({ status: "allowed" }),
      VehicleEntry.countDocuments({ status: "denied" }),
      VehicleEntry.countDocuments({ isRegistered: false })
    ]);

    res.json({
      todayCount,
      totalCount,
      allowedCount,
      deniedCount,
      unknownCount
    });
  } catch (err) {
    next(err);
  }
});

export default router;
