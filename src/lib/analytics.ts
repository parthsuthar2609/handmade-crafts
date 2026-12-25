import type { OrderSummaryRecord } from "@/lib/orders";

/**
 * Turns orders into dashboard figures. Cancelled orders are left out.
 */

export interface Ranked {
  key: string;
  label: string;
  units: number;
  value: number;
}

const dayInIndia = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" });

function add(map: Map<string, Ranked>, key: string, label: string, units: number, value: number) {
  const row = map.get(key) ?? { key, label, units: 0, value: 0 };
  row.units += units;
  row.value += value;
  map.set(key, row);
}

export function analyse(orders: OrderSummaryRecord[], categoryOf: Record<string, string>, now: Date, days = 14) {
  const counted = orders.filter((order) => order.status !== "cancelled");
  const products = new Map<string, Ranked>();
  const categories = new Map<string, Ranked>();
  const customers = new Map<string, Ranked & { orders: number; subscribed: boolean }>();
  const daily = new Map<string, number>();
  for (let back = days - 1; back >= 0; back--) daily.set(dayInIndia.format(new Date(now.getTime() - back * 86_400_000)), 0);

  for (const order of counted) {
    const day = dayInIndia.format(new Date(order.orderedAt));
    const current = daily.get(day);
    if (current !== undefined) daily.set(day, current + order.total);

    const email = order.email.toLowerCase();
    const customer = customers.get(email) ?? { key: email, label: order.name, units: 0, value: 0, orders: 0, subscribed: order.subscribed };
    customer.orders += 1;
    customer.value += order.total;
    for (const line of order.lines) {
      const value = line.unitPrice * line.quantity;
      const category = categoryOf[line.productId] ?? "Other";
      customer.units += line.quantity;
      add(products, line.productId, line.name, line.quantity, value);
      add(categories, category, category, line.quantity, value);
    }
    customers.set(email, customer);
  }

  const byUnits = (a: Ranked, b: Ranked) => b.units - a.units || b.value - a.value;
  const totalValue = counted.reduce((sum, order) => sum + order.total, 0);
  return {
    orderCount: counted.length,
    totalValue,
    averageValue: counted.length ? totalValue / counted.length : 0,
    units: [...products.values()].reduce((sum, row) => sum + row.units, 0),
    products: [...products.values()].sort(byUnits),
    categories: [...categories.values()].sort((a, b) => b.value - a.value),
    customers: [...customers.values()].sort((a, b) => b.value - a.value),
    daily: [...daily].map(([day, value]) => ({ day, value })),
  };
}
