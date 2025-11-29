import express from "express";
import axios from "axios";
import { OCR_API_KEY, OCR_API_URL } from "../config/env.js";
import { authRequired } from "../middleware/auth.js";
import { cleanPlateNumber } from "../utils/validate.js";

const router = express.Router();

// POST /api/scan
router.post("/", authRequired, async (req, res, next) => {
  try {
    const { imageBase64 } = req.body;
    if (!imageBase64) {
      return res.status(400).json({ message: "imageBase64 is required" });
    }

    if (!OCR_API_KEY || !OCR_API_URL) {
      return res
        .status(500)
        .json({ message: "OCR API configuration missing" });
    }

    const formData = new URLSearchParams();
    formData.append("base64Image", `data:image/jpeg;base64,${imageBase64}`);
    formData.append("language", "eng");
    formData.append("isOverlayRequired", "false");

    const ocrResponse = await axios.post(OCR_API_URL, formData, {
      headers: {
        apikey: OCR_API_KEY,
        "Content-Type": "application/x-www-form-urlencoded"
      },
      timeout: 20000
    });

    const data = ocrResponse.data;

    let rawText = "";
    if (data && data.ParsedResults && data.ParsedResults.length > 0) {
      rawText = data.ParsedResults[0].ParsedText || "";
    }

    const plateNumber = cleanPlateNumber(rawText);

    res.json({
      plateNumber,
      rawText
    });
  } catch (err) {
    console.error("OCR error:", err?.response?.data || err.message);
    next(err);
  }
});

export default router;
