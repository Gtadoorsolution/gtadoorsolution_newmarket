import nodemailer from "nodemailer";

// SMTP credentials come from .env.local — see .env.local.example.
const host = process.env.SMTP_HOST;
const port = Number(process.env.SMTP_PORT ?? 587);
const user = process.env.SMTP_USER;
const pass = process.env.SMTP_PASS;

/** True only when all SMTP settings are present. */
export const mailConfigured = Boolean(host && user && pass);

export const transporter = mailConfigured
  ? nodemailer.createTransport({
      host,
      port,
      secure: port === 465, // true for 465, false for 587/STARTTLS
      auth: { user: user!, pass: pass! },
    })
  : null;

export const mailOptions = {
  from: process.env.CONTACT_FROM_EMAIL ?? user ?? "no-reply@example.ca",
  to: process.env.CONTACT_TO_EMAIL ?? user ?? "",
};
