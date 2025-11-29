import dotenv from "dotenv";
dotenv.config();

export const {
  MONGO_URI,
  JWT_SECRET,
  CLIENT_URL,
  PORT,
  OCR_API_KEY,
  OCR_API_URL,
  SENDGRID_API_KEY,
  ALERT_EMAIL_FROM,
  ALERT_EMAIL_TO
} = process.env;
