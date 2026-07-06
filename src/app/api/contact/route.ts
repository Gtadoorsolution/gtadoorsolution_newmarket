import { NextResponse } from "next/server";
import { transporter, mailOptions, mailConfigured } from "@/config/nodemailer";
import { findService } from "@/content/services";

export async function POST(req: Request) {
  let data: Record<string, string> | null = null;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const { name, phone, service, message, company } = data ?? {};

  // Honeypot: bots fill the hidden "company" field — silently accept & drop.
  if (company) return NextResponse.json({ ok: true });

  if (!name || !phone) {
    return NextResponse.json(
      { error: "Please provide your name and phone number." },
      { status: 400 }
    );
  }

  const serviceLabel = service ? findService(service)?.title ?? service : "Not specified";
  const subject = `New locksmith request — ${name}`;
  const text =
    `Name: ${name}\n` +
    `Phone: ${phone}\n` +
    `Service: ${serviceLabel}\n` +
    `Message: ${message || "-"}`;
  const html = `
    <h2>New locksmith request</h2>
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
    <p><strong>Service:</strong> ${escapeHtml(serviceLabel)}</p>
    <p><strong>Message:</strong> ${escapeHtml(message || "-")}</p>`;

  // No SMTP configured yet (dev / pre-launch): log instead of failing.
  if (!mailConfigured || !transporter) {
    console.log("[contact] Mail not configured. Submission:", {
      name,
      phone,
      service: serviceLabel,
      message,
    });
    return NextResponse.json({ ok: true });
  }

  try {
    await transporter.sendMail({ ...mailOptions, subject, text, html });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] sendMail failed:", err);
    return NextResponse.json(
      { error: "Could not send your request. Please call us instead." },
      { status: 500 }
    );
  }
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
