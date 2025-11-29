import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import { CLIENT_URL, PORT } from "./config/env.js";
import authRoutes from "./routes/authRoutes.js";
import vehicleRoutes from "./routes/vehicleRoutes.js";
import entryRoutes from "./routes/entryRoutes.js";
import statsRoutes from "./routes/statsRoutes.js";
import ocrRoutes from "./routes/ocrRoutes.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(express.json({ limit: "10mb" }));

app.use(
  cors({
    origin: CLIENT_URL,
    credentials: false,
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

app.use("/api/auth", authRoutes);
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/entries", entryRoutes);
app.use("/api/stats", statsRoutes);
app.use("/api/scan", ocrRoutes);

app.get("/", (req, res) => {
  res.json({ message: "AI Smart Campus Vehicle Access API" });
});

app.use(notFound);
app.use(errorHandler);

const port = PORT || 5000;
connectDB().then(() => {
  app.listen(port, () => console.log(`Server running on port ${port}`));
});
