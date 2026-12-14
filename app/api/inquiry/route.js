import nodemailer from "nodemailer";
import { inquirySummary, validateInquiry } from "@/lib/inquiry";

export const runtime = "nodejs";

export async function POST(request) {
  const length = Number(request.headers.get("content-length"));
  if (length > 16000) return Response.json({ error: "Inquiry is too large." }, { status: 413 });

  let input;
  try {
    const body = await request.text();
    if (body.length > 16000) return Response.json({ error: "Inquiry is too large." }, { status: 413 });
    input = JSON.parse(body);
  } catch {
    return Response.json({ error: "Please provide a valid inquiry." }, { status: 400 });
  }
  if (input?.website) return Response.json({ error: "Unable to submit inquiry." }, { status: 400 });
  const result = validateInquiry(input);
  if (result.error) return Response.json({ error: result.error }, { status: 400 });

  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASSWORD, SMTP_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASSWORD || !SMTP_FROM) {
    console.error("Inquiry email is not configured.");
    return Response.json({ error: "Email delivery is temporarily unavailable. Please send your details on WhatsApp instead." }, { status: 503 });
  }

  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT),
      secure: SMTP_SECURE === "true",
      auth: { user: SMTP_USER, pass: SMTP_PASSWORD }
    });
    await transport.sendMail({
      from: SMTP_FROM,
      to: "waypavesignaturecleaning@gmail.com",
      replyTo: result.data.email || undefined,
      subject: "New Waypave cleaning quote request",
      text: inquirySummary(result.data)
    });
    return Response.json({ success: true });
  } catch (error) {
    console.error("Inquiry email delivery failed:", error);
    return Response.json({ error: "We couldn't send your request by email. Please send your details on WhatsApp instead." }, { status: 502 });
  }
}
