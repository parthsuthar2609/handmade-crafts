import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { priceOrder, type CheckoutLineInput } from "@/lib/order-pricing";
import { validateCheckout, type CheckoutField } from "@/lib/validation";
import { OrderModel } from "@/models/Order";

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
  const body = (await request.json().catch(() => null)) as {
    customer?: Partial<Record<CheckoutField | "apartment", unknown>>;
    items?: CheckoutLineInput[];
  } | null;
  if (!body) return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });

  const errors = validateCheckout(body.customer ?? {});
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, message: "Please correct the highlighted fields.", errors }, { status: 422 });
  }

  try {
    const { order, error } = await priceOrder(body.items ?? []);
    if (!order) {
      return NextResponse.json({ ok: false, message: error ?? "Unable to price your order." }, { status: 422 });
    }

    const text = (field: CheckoutField | "apartment") => String(body.customer?.[field] ?? "").trim().slice(0, 200);
    const customer = Object.fromEntries(CUSTOMER_FIELDS.map((field) => [field, text(field)]));
    // The flat number belongs to the address, so keep the two together.
    if (text("apartment")) customer.address = `${text("apartment")}, ${customer.address}`;

    await connectToDatabase();
    const saved = await OrderModel.create({ ...order, customer });
    const reference = String(saved._id).slice(-6).toUpperCase();
    return NextResponse.json({ ok: true, reference, message: "Your order has been placed. We'll contact you to confirm it." });
  } catch (saveError) {
    console.error("Order not saved:", saveError);
    return NextResponse.json({ ok: false, message: "We couldn't place your order. Please try again." }, { status: 503 });
  }
}
