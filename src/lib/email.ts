import "server-only"; // LEARN: build fails if a client component imports this file, so secrets never reach the browser.
import nodemailer from "nodemailer";

/**
 * LEARN: What is SMTP?
 * SMTP is the standard protocol for sending email. Any mail provider (Gmail, Outlook,
 * Brevo, your hosting company...) gives you: a host, a port, a username and a password.
 * Nodemailer is the Node.js library that speaks SMTP for us.
 *
 * Why a separate file? route.ts should only deal with HTTP. Mail logic lives here,
 * so changing provider only means changing the .env.local values.
 */

export interface ContactEmailInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type SendResult = { ok: true } | { ok: false; reason: "not-configured" | "send-failed" };

/** LEARN: user text goes into an HTML email, so escape it. Otherwise someone could inject HTML/links. */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** LEARN: line breaks in a subject can be abused for "header injection", so flatten to one line. */
function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function sendContactEmail(input: ContactEmailInput): Promise<SendResult> {
  // LEARN: process.env reads values from .env.local. They only exist on the server.
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 587);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.CONTACT_INBOX_EMAIL;
  // Many providers (Gmail especially) require the "from" address to be the same as SMTP_USER.
  const from = process.env.CONTACT_FROM_EMAIL || user;

  if (!host || !user || !pass || !to || !from) return { ok: false, reason: "not-configured" };

  // LEARN: port 465 = encrypted from the start (secure: true).
  // Port 587 = starts plain, then upgrades with STARTTLS (secure: false). Both are encrypted in practice.
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  try {
    await transporter.sendMail({
      from: `"Handmade Crafts" <${from}>`,
      to,
      // LEARN: replyTo means pressing "Reply" in your inbox writes to the visitor, not to the SMTP account.
      replyTo: input.email,
      subject: `[Contact] ${oneLine(input.subject)} — ${oneLine(input.name)}`,
      html: `
        <h2>New message from the website</h2>
        <p><strong>Name:</strong> ${escapeHtml(input.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(input.email)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(input.subject)}</p>
        <p><strong>Message:</strong></p>
        <p style="white-space:pre-wrap">${escapeHtml(input.message)}</p>
      `,
      // Plain-text fallback for mail clients that don't render HTML.
      text: `Name: ${input.name}\nEmail: ${input.email}\nSubject: ${input.subject}\n\n${input.message}`,
    });
    return { ok: true };
  } catch (err) {
    // LEARN: sendMail throws on wrong password, wrong host, blocked port, etc. Log it for you, hide it from the visitor.
    console.error("SMTP send failed:", err);
    return { ok: false, reason: "send-failed" };
  }
}
