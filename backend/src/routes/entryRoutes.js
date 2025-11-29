import express from "express";
import { VehicleEntry } from "../models/VehicleEntry.js";
import { RegisteredVehicle } from "../models/RegisteredVehicle.js";
import { authRequired } from "../middleware/auth.js";
import { sendAlertEmail } from "../utils/email.js";

const router = express.Router();

// POST /api/entries
router.post("/", authRequired, async (req, res, next) => {
  try {
    const { plateNumber, gateName, imageBase64, status, flags } = req.body;
    if (!plateNumber || !gateName) {
      return res
        .status(400)
        .json({ message: "plateNumber and gateName required" });
    }

    const plateUpper = plateNumber.toUpperCase();
    const registered = await RegisteredVehicle.findOne({
      plateNumber: plateUpper
    });

    const effectiveStatus = status || "allowed";
    const isRegistered = !!registered;

    let alertSent = false;

    const entry = await VehicleEntry.create({
      plateNumber: plateUpper,
      gateName,
      imageBase64,
      isRegistered,
      status: effectiveStatus,
      flags: flags || [],
      markedBy: req.user._id,
      alertSent: false
    });

    const shouldAlert = !isRegistered || effectiveStatus === "denied";

    if (shouldAlert) {
      try {
        await sendAlertEmail({
          plateNumber: plateUpper,
          gateName,
          status: effectiveStatus,
          isRegistered,
          entryTime: entry.entryTime
        });
        entry.alertSent = true;
        alertSent = true;
        await entry.save();
      } catch (err) {
        console.error("Error sending alert email:", err.message);
      }
    }

    const responseEntry = entry.toObject();
    responseEntry.alertSent = alertSent;

    res.status(201).json(responseEntry);
  } catch (err) {
    next(err);
  }
});

// GET /api/entries?from=&to=&plate=&limit=
router.get("/", authRequired, async (req, res, next) => {
  try {
    const { from, to, plate, limit } = req.query;
    const query = {};

    if (from || to) {
      query.entryTime = {};
      if (from) query.entryTime.$gte = new Date(from);
      if (to) query.entryTime.$lte = new Date(to);
    }

    if (plate) {
      query.plateNumber = { $regex: plate.toUpperCase(), $options: "i" };
    }

    let q = VehicleEntry.find(query)
      .populate("markedBy", "name email role")
      .sort({ entryTime: -1 });

    if (limit) {
      const parsedLimit = parseInt(limit, 10);
      if (!isNaN(parsedLimit) && parsedLimit > 0) {
        q = q.limit(parsedLimit);
      }
    }

    const entries = await q;
    res.json(entries);
  } catch (err) {
    next(err);
  }
});

export default router;
