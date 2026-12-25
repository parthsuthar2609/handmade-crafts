import "server-only";
import { connectToDatabase } from "@/lib/db";
import { OrderModel } from "@/models/Order";
import { SubscriberModel } from "@/models/Subscriber";
import type { PricedLine } from "@/lib/order-pricing";

/**
 * Orders for invoices and a future admin area.
 * Contains customers' personal details: only call this from server code that has checked
 * who is asking. There is no login yet, so do not expose it on a public page or API route.
 * Not cached; in a page, call it inside a <Suspense> boundary.
 */

export interface OrderSummaryRecord {
  id: string;
  orderedAt: string;
  status: string;
  name: string;
  email: string;
  subscribed: boolean;
  phone: string;
  address: string;
  lines: PricedLine[];
  subtotal: number;
  shipping: number;
  total: number;
  currency: string;
}

export async function getOrders(): Promise<OrderSummaryRecord[]> {
  await connectToDatabase();
  const [orders, subscribers] = await Promise.all([
    OrderModel.find().sort({ createdAt: -1 }).lean(),
    SubscriberModel.find({}, { email: 1 }).lean(),
  ]);
  const subscribed = new Set(subscribers.map((subscriber) => subscriber.email));

  return orders.map((order) => {
    // lean() returns the stored Map as a plain object.
    const customer = order.customer as unknown as Record<string, string>;
    const email = customer.email ?? "";
    return {
      id: String(order._id),
      orderedAt: order.createdAt.toISOString(),
      status: order.status,
      name: `${customer.firstName} ${customer.lastName}`,
      email,
      subscribed: subscribed.has(email.toLowerCase()),
      phone: customer.phone ?? "",
      address: [customer.address, customer.city, customer.state, customer.postalCode, customer.country].filter(Boolean).join(", "),
      lines: JSON.parse(JSON.stringify(order.lines)) as PricedLine[],
      subtotal: order.subtotal,
      shipping: order.shipping,
      total: order.total,
      currency: order.currency,
    };
  });
}
