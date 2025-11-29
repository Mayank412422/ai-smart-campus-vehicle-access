import express from "express";
import { RegisteredVehicle } from "../models/RegisteredVehicle.js";
import { authRequired, requireRole } from "../middleware/auth.js";

const router = express.Router();

// GET /api/vehicles
router.get("/", authRequired, requireRole("admin"), async (req, res, next) => {
  try {
    const vehicles = await RegisteredVehicle.find().sort({ createdAt: -1 });
    res.json(vehicles);
  } catch (err) {
    next(err);
  }
});

// POST /api/vehicles
router.post("/", authRequired, requireRole("admin"), async (req, res, next) => {
  try {
    const { plateNumber, ownerName, ownerType, department, contactNumber } =
      req.body;

    if (!plateNumber || !ownerName || !ownerType) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const vehicle = await RegisteredVehicle.create({
      plateNumber: plateNumber.toUpperCase(),
      ownerName,
      ownerType,
      department,
      contactNumber
    });

    res.status(201).json(vehicle);
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "Plate number must be unique" });
    }
    next(err);
  }
});

// PUT /api/vehicles/:id
router.put("/:id", authRequired, requireRole("admin"), async (req, res, next) => {
  try {
    const { id } = req.params;
    const { plateNumber, ownerName, ownerType, department, contactNumber } =
      req.body;

    const vehicle = await RegisteredVehicle.findByIdAndUpdate(
      id,
      {
        plateNumber: plateNumber?.toUpperCase(),
        ownerName,
        ownerType,
        department,
        contactNumber
      },
      { new: true }
    );

    if (!vehicle) {
      return res.status(404).json({ message: "Vehicle not found" });
    }

    res.json(vehicle);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/vehicles/:id
router.delete(
  "/:id",
  authRequired,
  requireRole("admin"),
  async (req, res, next) => {
    try {
      const { id } = req.params;
      const deleted = await RegisteredVehicle.findByIdAndDelete(id);
      if (!deleted) {
        return res.status(404).json({ message: "Vehicle not found" });
      }
      res.json({ message: "Vehicle deleted" });
    } catch (err) {
      next(err);
    }
  }
);

export default router;
