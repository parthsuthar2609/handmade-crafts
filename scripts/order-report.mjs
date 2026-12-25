/**
 * Read-only: list each order with the customer's name and what they bought.
 *
 *   node --env-file=.env.local scripts/order-report.mjs                all orders
 *   node --env-file=.env.local scripts/order-report.mjs --subscribers  only customers who subscribed
 */
import mongoose from "mongoose";

if (!process.env.MONGODB_URI) {
  console.error("MONGODB_URI is not set in .env.local.");
  process.exit(1);
}

try {
  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
  const db = mongoose.connection;
  const subscribers = new Set((await db.collection("subscribers").find().toArray()).map((s) => s.email));
  const orders = await db.collection("orders").find().sort({ createdAt: -1 }).toArray();
  const onlySubscribers = process.argv.includes("--subscribers");

  for (const order of orders) {
    const { firstName, lastName, email = "" } = order.customer;
    const subscribed = subscribers.has(email.toLowerCase());
    if (onlySubscribers && !subscribed) continue;

    console.log(`\nOrder ${order._id} | ${order.createdAt.toLocaleDateString("en-IN")} | ${order.status}`);
    console.log(`Name: ${firstName} ${lastName} | Subscriber: ${subscribed ? "yes" : "no"}`);
    for (const line of order.lines) {
      const options = Object.values(line.variant ?? {}).join(", ");
      console.log(`  ${line.quantity} x ${line.name}${options ? ` (${options})` : ""} @ Rs ${line.unitPrice}`);
    }
    console.log(`Subtotal Rs ${order.subtotal} + shipping Rs ${order.shipping} = Total Rs ${order.total}`);
  }
  if (orders.length === 0) console.log("No orders yet.");
} finally {
  await mongoose.disconnect();
}
