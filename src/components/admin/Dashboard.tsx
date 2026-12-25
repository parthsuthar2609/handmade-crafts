import type { ReactNode } from "react";
import { BarList, ColumnChart } from "@/components/admin/Charts";
import { Button } from "@/components/common/Button";
import { analyse } from "@/lib/analytics";
import type { OrderSummaryRecord } from "@/lib/orders";
import { formatPrice } from "@/utils/format";

interface DashboardProps {
  orders: OrderSummaryRecord[];
  categoryOf: Record<string, string>;
  subscriberCount: number;
  messageCount: number;
  now: Date;
  /** Search text for the order table: part of an email, customer name or product name */
  query: string;
}

const orderedOn = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" });

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="min-w-0 border border-line bg-white p-6">
      <h2 className="mb-5 font-sans text-xs font-medium uppercase tracking-[0.2em]">{title}</h2>
      {children}
    </section>
  );
}

function Table({ head, children }: { head: string[]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-line">
            {head.map((label) => (
              <th key={label} scope="col" className="px-2 py-2 font-medium whitespace-nowrap">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line align-top [&_td]:px-2 [&_td]:py-3">{children}</tbody>
      </table>
    </div>
  );
}

export function Dashboard({ orders, categoryOf, subscriberCount, messageCount, now, query }: DashboardProps) {
  const stats = analyse(orders, categoryOf, now);
  const needle = query.trim().toLowerCase();
  const matches = needle
    ? orders.filter((order) => [order.email, order.name, ...order.lines.map((line) => line.name)].some((text) => text.toLowerCase().includes(needle)))
    : orders;

  const tiles = [
    { label: "Orders", value: String(stats.orderCount) },
    { label: "Order value", value: formatPrice(stats.totalValue) },
    { label: "Items ordered", value: String(stats.units) },
    { label: "Average order", value: formatPrice(Math.round(stats.averageValue)) },
    { label: "Customers", value: String(stats.customers.length) },
    { label: "Subscribers", value: String(subscriberCount) },
    { label: "Messages", value: String(messageCount) },
  ];

  return (
    <div className="space-y-8">
      <p className="text-sm text-graphite">Figures count every order that isn&apos;t cancelled.</p>

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
        {tiles.map((tile) => (
          <div key={tile.label} className="bg-mist p-4">
            <dt className="text-xs text-graphite">{tile.label}</dt>
            <dd className="mt-1 text-2xl font-medium">{tile.value}</dd>
          </div>
        ))}
      </dl>

      <Card title="Order value, last 14 days">
        <ColumnChart data={stats.daily} format={formatPrice} />
      </Card>

      <div className="grid gap-8 lg:grid-cols-2">
        <Card title="Top products by items ordered">
          <BarList rows={stats.products.slice(0, 8).map((row) => ({ key: row.key, label: row.label, amount: row.units, text: `${row.units} · ${formatPrice(row.value)}` }))} />
        </Card>
        <Card title="Order value by category">
          <BarList rows={stats.categories.map((row) => ({ key: row.key, label: row.label, amount: row.value, text: formatPrice(row.value) }))} />
        </Card>
      </div>

      <Card title={`Orders (${matches.length})`}>
        <form method="get" className="mb-5 flex flex-col gap-3 sm:flex-row">
          <label htmlFor="q" className="sr-only">
            Search orders by email, name or product
          </label>
          <input id="q" name="q" type="search" defaultValue={query} placeholder="Search email, name or product" className="field flex-1" />
          <Button type="submit">Search</Button>
        </form>
        {matches.length === 0 ? (
          <p className="text-sm text-graphite">No matching orders.</p>
        ) : (
          <Table head={["#", "Date", "Customer", "Products", "Total", "Status"]}>
            {matches.map((order, index) => (
              <tr key={order.id}>
                <td>{index + 1}</td>
                <td className="whitespace-nowrap">{orderedOn.format(new Date(order.orderedAt))}</td>
                <td>
                  {order.name}
                  <br />
                  <span className="text-graphite">{order.email}</span>
                  <br />
                  <span className="text-graphite">
                    {order.phone}
                    <br />
                    {order.address}
                  </span>
                </td>
                <td>
                  {order.lines.map((line, position) => (
                    <p key={position}>
                      {line.quantity} × {line.name}
                      {line.variant && <span className="text-graphite"> ({Object.values(line.variant).join(", ")})</span>}
                    </p>
                  ))}
                </td>
                <td className="whitespace-nowrap">{formatPrice(order.total)}</td>
                <td>{order.status}</td>
              </tr>
            ))}
          </Table>
        )}
      </Card>

      <Card title="Customers by email">
        <Table head={["#", "Email", "Name", "Orders", "Items", "Value", "Subscribed"]}>
          {stats.customers.map((customer, index) => (
            <tr key={customer.key}>
              <td>{index + 1}</td>
              <td>{customer.key}</td>
              <td>{customer.label}</td>
              <td>{customer.orders}</td>
              <td>{customer.units}</td>
              <td className="whitespace-nowrap">{formatPrice(customer.value)}</td>
              <td>{customer.subscribed ? "Yes" : "No"}</td>
            </tr>
          ))}
        </Table>
      </Card>

      <Card title="Products ordered">
        <Table head={["#", "Product", "Items", "Value"]}>
          {stats.products.map((row, index) => (
            <tr key={row.key}>
              <td>{index + 1}</td>
              <td>{row.label}</td>
              <td>{row.units}</td>
              <td className="whitespace-nowrap">{formatPrice(row.value)}</td>
            </tr>
          ))}
        </Table>
      </Card>
    </div>
  );
}
