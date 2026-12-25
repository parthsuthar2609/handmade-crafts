import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { Dashboard } from "@/components/admin/Dashboard";
import { LogoutButton } from "@/components/admin/LogoutButton";
import { Container } from "@/components/common/Container";
import { getAdmin } from "@/lib/admin-auth";
import { getOrders } from "@/lib/orders";
import { getAllProducts } from "@/lib/products";
import { getCategoryName } from "@/data/categories";
import { ContactMessageModel } from "@/models/ContactMessage";
import { SubscriberModel } from "@/models/Subscriber";

export const metadata: Metadata = { title: "Admin dashboard", robots: { index: false, follow: false } };

async function AdminContent({ searchParams }: { searchParams: PageProps<"/admin">["searchParams"] }) {
  await connection(); // everything below depends on who is asking and on the current time
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login"); // must stay above every data read

  const [{ q }, orders, products, subscriberCount, messageCount] = await Promise.all([
    searchParams,
    getOrders(),
    getAllProducts(),
    SubscriberModel.countDocuments(),
    ContactMessageModel.countDocuments(),
  ]);
  const categoryOf = Object.fromEntries(products.map((product) => [product.id, getCategoryName(product.category)]));

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl">Welcome, {admin.name}</h1>
        <LogoutButton />
      </div>
      <Dashboard
        orders={orders}
        categoryOf={categoryOf}
        subscriberCount={subscriberCount}
        messageCount={messageCount}
        now={new Date()}
        query={typeof q === "string" ? q : ""}
      />
    </>
  );
}

export default function AdminPage({ searchParams }: PageProps<"/admin">) {
  return (
    <Container className="py-12 md:py-16">
      <Suspense fallback={<p role="status">Loading the dashboard…</p>}>
        <AdminContent searchParams={searchParams} />
      </Suspense>
    </Container>
  );
}
