import sgMail from "@sendgrid/mail";
import {
  SENDGRID_API_KEY,
  ALERT_EMAIL_FROM,
  ALERT_EMAIL_TO,
  CLIENT_URL
} from "../config/env.js";

const isConfigured =
  !!SENDGRID_API_KEY && !!ALERT_EMAIL_FROM && !!ALERT_EMAIL_TO;

if (SENDGRID_API_KEY) {
  sgMail.setApiKey(SENDGRID_API_KEY);
}

export const sendAlertEmail = async ({
  plateNumber,
  gateName,
  status,
  isRegistered,
  entryTime
}) => {
  if (!isConfigured) return;

  const subject = `[Campus Alert] Vehicle ${plateNumber} - ${
    status === "denied" ? "DENIED" : "UNKNOWN"
  } at ${gateName}`;

  const textLines = [
    `Vehicle Plate: ${plateNumber}`,
    `Gate: ${gateName}`,
    `Status: ${status}`,
    `Registered in system: ${isRegistered ? "YES" : "NO"}`,
    `Entry Time: ${new Date(entryTime).toLocaleString()}`,
    "",
    CLIENT_URL ? `View dashboard: ${CLIENT_URL}` : ""
  ];

  const msg = {
    to: ALERT_EMAIL_TO,
    from: ALERT_EMAIL_FROM,
    subject,
    text: textLines.join("\n")
  };

  try {
    await sgMail.send(msg);
  } catch (err) {
    console.error("SendGrid error:", err?.response?.body || err.message);
  }
};
