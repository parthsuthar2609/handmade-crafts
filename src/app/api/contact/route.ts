import { NextResponse } from "next/server";
import { validateContact, type ContactField } from "@/lib/validation";
import { sendContactEmail } from "@/lib/email";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/db";
import { ContactMessageModel } from "@/models/ContactMessage";

/**
 * LEARN: Route Handler.
 * A file named route.ts inside app/api/contact/ becomes the endpoint POST /api/contact.
 * Exporting a function called POST handles POST requests. This runs on the server only.
 *
 * Flow: read JSON -> validate -> send email -> respond with JSON.
 */
export async function POST(request: Request) {
  // 1. Read the body. .catch(() => ({})) stops bad/empty JSON from crashing the route.
  const body = (await request.json().catch(() => ({}))) as Partial<Record<ContactField, unknown>>;

  // 2. NEVER trust the browser: validate again on the server (client checks can be bypassed).
  const errors = validateContact(body);
  if (Object.keys(errors).length > 0) {
    // 422 = "I understood the request, but the data is invalid".
    return NextResponse.json({ ok: false, message: "Please correct the highlighted fields.", errors }, { status: 422 });
  }

  // 3. Validation passed, so these are non-empty strings.
  const input = {
    name: String(body.name).trim(),
    email: String(body.email).trim(),
    subject: String(body.subject).trim(),
    message: String(body.message).trim(),
  };
  const result = await sendContactEmail(input);

  // Keep a copy, including messages whose email failed. A database problem must not block the form.
  if (isDatabaseConfigured()) {
    try {
      await connectToDatabase();
      await ContactMessageModel.create({ ...input, emailSent: result.ok });
    } catch (saveError) {
      console.error("Contact message not saved:", saveError);
    }
  }

  // 4. Report failures honestly so the user never sees "sent" for an email that wasn't.
  if (!result.ok) {
    console.error(`Contact email not sent: ${result.reason}`);
    // 503 = service unavailable (email not set up), 502 = the email provider failed.
    const status = result.reason === "not-configured" ? 503 : 502;
    return NextResponse.json(
      { ok: false, message: "We couldn't send your message right now. Please try again later." },
      { status },
    );
  }

  return NextResponse.json({ ok: true, message: "Thanks for reaching out — we'll reply within 1–2 business days." });
}
