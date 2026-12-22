import { NextResponse } from "next/server";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/db";
import { validateNewsletter } from "@/lib/validation";
import { SubscriberModel } from "@/models/Subscriber";

/**
 * Newsletter sign-up endpoint.
 * Validates the email server-side. Connect your email service provider (Mailchimp, Klaviyo, etc.)
 * where marked below using NEWSLETTER_API_KEY / NEWSLETTER_LIST_ID.
 */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { email?: unknown };
  const errors = validateNewsletter(body);
  if (errors.email) {
    return NextResponse.json({ ok: false, message: errors.email, errors }, { status: 422 });
  }

  if (isDatabaseConfigured()) {
    try {
      await connectToDatabase();
      const email = String(body.email).trim().toLowerCase();
      await SubscriberModel.updateOne({ email }, { email }, { upsert: true });
    } catch (saveError) {
      console.error("Subscriber not saved:", saveError);
      return NextResponse.json({ ok: false, message: "We couldn't sign you up right now. Please try again." }, { status: 502 });
    }
  }

  if (process.env.NEWSLETTER_API_KEY) {
    // TODO: subscribe `body.email` with your email service provider here.
  }

  return NextResponse.json({ ok: true, message: "Thank you for subscribing — watch your inbox for letters from the studio." });
}
