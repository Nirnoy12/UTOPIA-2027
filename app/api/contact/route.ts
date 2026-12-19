import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { SITE_CONFIG } from "@/data/site";

export const runtime = "nodejs";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  topic?: unknown;
  message?: unknown;
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getSmtpConfig() {
  const host = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const rawPort = Number(process.env.SMTP_PORT || "465");
  const port = Number.isFinite(rawPort) && rawPort > 0 ? rawPort : 465;
  const secureEnv = process.env.SMTP_SECURE?.trim().toLowerCase();
  const secure = secureEnv ? secureEnv === "true" : port === 465;
  const user = process.env.SMTP_USER?.trim() || "";
  const pass = process.env.SMTP_PASS?.replace(/\s+/g, "") || "";
  const from = process.env.SMTP_FROM?.trim() || (user ? `"UTOPIA 2K27" <${user}>` : "");
  const receiverEmail =
    process.env.CONTACT_RECEIVER_EMAIL?.trim() || SITE_CONFIG.contactEmail;
  const adminRecipients = Array.from(
    new Set(
      [
        ...receiverEmail.split(",").map((addr) => addr.trim()).filter(Boolean),
        "arghakamal.527@gmail.com",
      ]
    )
  );

  return { host, port, secure, user, pass, from, receiverEmail, adminRecipients };
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? sanitizeHeaderValue(body.name) : "";
  const email = typeof body.email === "string" ? sanitizeHeaderValue(body.email) : "";
  const topic =
    typeof body.topic === "string" && body.topic.trim()
      ? sanitizeHeaderValue(body.topic)
      : "General Question";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json(
      { error: "Please enter a valid name (at least 2 characters)." },
      { status: 400 }
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }
  if (message.length < 10 || message.length > 5000) {
    return NextResponse.json(
      { error: "Please write at least 10 characters in your message." },
      { status: 400 }
    );
  }

  const smtp = getSmtpConfig();
  if (!smtp.user || !smtp.pass || !smtp.from) {
    return NextResponse.json(
      {
        error:
          "Email service is not configured yet. Please contact us directly at " +
          SITE_CONFIG.contactEmail +
          ".",
      },
      { status: 503 }
    );
  }

  const transporter = nodemailer.createTransport({
    host: smtp.host,
    port: smtp.port,
    secure: smtp.secure,
    auth: {
      user: smtp.user,
      pass: smtp.pass,
    },
  });

  const safeNameHtml = escapeHtml(name);
  const safeEmailHtml = escapeHtml(email);
  const safeTopicHtml = escapeHtml(topic);
  const safeMessageHtml = escapeHtml(message).replace(/\n/g, "<br />");
  const safeReceiverHtml = escapeHtml(smtp.receiverEmail);

  const adminMail = {
    from: smtp.from,
    to: smtp.adminRecipients,
    replyTo: `"${name.replace(/"/g, "")}" <${email}>`,
    subject: `[UTOPIA 2K27] ${topic} — ${name}`,
    text: [
      `New inquiry from UTOPIA 2K27 Contact Form`,
      ``,
      `Name: ${name}`,
      `Email: ${email}`,
      `Topic: ${topic}`,
      ``,
      `Message:`,
      message,
    ].join("\n"),
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #18110f; background: #fffaf1; border: 2px solid #18110f; border-radius: 16px; padding: 24px;">
        <p style="margin: 0 0 8px; font-size: 11px; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: #d9381e;">
          UTOPIA 2K27 · Contact Inquiry
        </p>
        <h2 style="margin: 0 0 16px; font-size: 22px; color: #18110f;">${safeTopicHtml}</h2>
        <p style="margin: 0 0 6px; font-size: 14px;"><strong>Name:</strong> ${safeNameHtml}</p>
        <p style="margin: 0 0 16px; font-size: 14px;"><strong>Reply-To Email:</strong> <a href="mailto:${safeEmailHtml}" style="color: #d9381e;">${safeEmailHtml}</a></p>
        <div style="background: #fcf6ea; border: 1px solid rgba(24,17,15,0.2); border-radius: 12px; padding: 14px; font-size: 14px; line-height: 1.6;">
          ${safeMessageHtml}
        </div>
      </div>
    `,
  };

  const acknowledgementMail = {
    from: smtp.from,
    to: email,
    replyTo: smtp.receiverEmail,
    subject: `We received your message — UTOPIA 2K27 (MCKVIE)`,
    text: [
      `Hello ${name},`,
      ``,
      `Thank you for contacting UTOPIA 2K27 (MCKV Institute of Engineering, Liluah, Howrah).`,
      `We have received your message regarding "${topic}" and our team will reply to you shortly from ${smtp.receiverEmail}.`,
      ``,
      `Your submitted message:`,
      message,
      ``,
      `Warm regards,`,
      `UTOPIA 2K27 Organizing Committee`,
      `MCKV Institute of Engineering`,
      `${smtp.receiverEmail}`,
    ].join("\n"),
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #18110f; background: #fffaf1; border: 2px solid #18110f; border-radius: 16px; padding: 24px;">
        <p style="margin: 0 0 8px; font-size: 11px; font-weight: 700; letter-spacing: 0.16em; text-transform: uppercase; color: #d9381e;">
          UTOPIA 2K27 · MCKV Institute of Engineering
        </p>
        <h2 style="margin: 0 0 12px; font-size: 22px; color: #18110f;">Thank you for reaching out, ${safeNameHtml}.</h2>
        <p style="margin: 0 0 14px; font-size: 14px; line-height: 1.6; color: #3a2b27;">
          We have received your inquiry regarding <strong>${safeTopicHtml}</strong>. Our coordinators will review it and reply directly to you from
          <a href="mailto:${safeReceiverHtml}" style="color: #d9381e; font-weight: 700;">${safeReceiverHtml}</a>.
        </p>
        <div style="background: #fcf6ea; border: 1px solid rgba(24,17,15,0.2); border-radius: 12px; padding: 14px; font-size: 13px; line-height: 1.6; color: #3a2b27;">
          <strong style="display: block; margin-bottom: 6px; color: #18110f;">Your Message:</strong>
          ${safeMessageHtml}
        </div>
        <p style="margin: 16px 0 0; font-size: 12px; color: #5a4036;">
          UTOPIA 2K27 · 29–30 January 2027 · MCKV Institute of Engineering, Liluah, Howrah
        </p>
      </div>
    `,
  };

  try {
    await Promise.all([
      transporter.sendMail(adminMail),
      transporter.sendMail(acknowledgementMail),
    ]);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("SMTP sendMail failed:", err);
    return NextResponse.json(
      {
        error:
          "Could not send email right now. Please try again or email us directly at " +
          smtp.receiverEmail +
          ".",
      },
      { status: 500 }
    );
  }
}
