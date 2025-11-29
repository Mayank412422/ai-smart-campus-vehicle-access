import mongoose from "mongoose";

const vehicleEntrySchema = new mongoose.Schema(
  {
    plateNumber: { type: String, required: true, uppercase: true },
    gateName: { type: String, required: true },
    imageBase64: { type: String },
    entryTime: { type: Date, default: Date.now },
    isRegistered: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ["allowed", "denied"],
      default: "allowed"
    },
    markedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    flags: [{ type: String }],
    alertSent: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export const VehicleEntry = mongoose.model("VehicleEntry", vehicleEntrySchema);
