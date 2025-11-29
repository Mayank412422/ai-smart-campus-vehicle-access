import mongoose from "mongoose";

const registeredVehicleSchema = new mongoose.Schema(
  {
    plateNumber: { type: String, required: true, unique: true, uppercase: true },
    ownerName: { type: String, required: true, trim: true },
    ownerType: {
      type: String,
      enum: ["Student", "Staff", "Visitor"],
      required: true
    },
    department: { type: String },
    contactNumber: { type: String }
  },
  { timestamps: true }
);

export const RegisteredVehicle = mongoose.model(
  "RegisteredVehicle",
  registeredVehicleSchema
);
