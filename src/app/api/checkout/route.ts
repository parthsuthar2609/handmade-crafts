import { NextResponse } from "next/server";
import { connectToDatabase, isDatabaseConfigured } from "@/lib/db";
import { OrderModel } from "@/models/Order";
import {
  PaymentNotImplementedError,
  createPaymentSession,
  getPaymentConfig,
  priceOrder,
  type CheckoutLineInput,
} from "@/lib/payments";
import { validateCheckout, type CheckoutField } from "@/lib/validation";

const CUSTOMER_FIELDS: CheckoutField[] = [
  "email",
  "firstName",
  "lastName",
  "address",
  "city",
  "state",
  "postalCode",
  "country",
  "phone",
];

export async function POST(request: Request) {
  let body: { customer?: Partial<Record<CheckoutField, unknown>>; items?: CheckoutLineInput[] };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const errors = validateCheckout(body.customer ?? {});
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, message: "Please correct the highlighted fields.", errors }, { status: 422 });
  }

  const { order, error } = await priceOrder(body.items ?? []);
  if (!order) {
    return NextResponse.json({ ok: false, message: error ?? "Unable to price your order." }, { status: 422 });
  }

  const { isConfigured } = getPaymentConfig();

  // Record the order as "pending". It is never marked paid here.
  if (isDatabaseConfigured()) {
    try {
      await connectToDatabase();
      const customer = Object.fromEntries(
        CUSTOMER_FIELDS.map((field) => [field, String(body.customer?.[field] ?? "").trim().slice(0, 200)]),
      );
      await OrderModel.create({ ...order, customer });
    } catch (saveError) {
      console.error("Order not saved:", saveError);
      // Never take payment for an order we have no record of.
      if (isConfigured) {
        return NextResponse.json(
          { ok: false, message: "We couldn't save your order. You have not been charged — please try again." },
          { status: 502 },
        );
      }
    }
  }
  if (!isConfigured) {
    return NextResponse.json(
      {
        ok: false,
        code: "payment_not_configured",
        message:
          "Online payment isn't set up yet, so your order has not been placed and you have not been charged. Please contact us to complete your purchase.",
        order,
      },
      { status: 503 },
    );
  }

  try {
    const email = String(body.customer?.email ?? "");
    const { redirectUrl } = await createPaymentSession(order, { email });
    return NextResponse.json({ ok: true, message: "Redirecting to secure payment…", redirectUrl });
  } catch (sessionError) {
    const notImplemented = sessionError instanceof PaymentNotImplementedError;
    return NextResponse.json(
      {
        ok: false,
        code: notImplemented ? "payment_not_implemented" : "payment_error",
        message: notImplemented
          ? "Payment integration is not complete yet. Your order has not been placed and you have not been charged."
          : "We couldn't start the payment. Your card has not been charged — please try again.",
      },
      { status: notImplemented ? 501 : 502 },
    );
  }
}
