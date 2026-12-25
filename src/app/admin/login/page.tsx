import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { AdminSetupForm } from "@/components/admin/AdminSetupForm";
import { Container } from "@/components/common/Container";
import { adminExists } from "@/lib/admin-auth";

export const metadata: Metadata = { title: "Admin sign in", robots: { index: false, follow: false } };

async function FirstTimeSetup() {
  await connection(); // always ask the database, never a prerendered answer
  const exists = await adminExists().catch(() => null);
  if (exists === null) return <p className="mt-10 text-sm text-graphite">The database can&apos;t be reached right now.</p>;
  if (exists) return null;

  return (
    <section className="mt-12 border-t border-line pt-10">
      <h2 className="mb-2 text-3xl">First-time setup</h2>
      <p className="mb-6 text-sm text-graphite">Create the admin account. This can be done only once.</p>
      <AdminSetupForm />
    </section>
  );
}

export default function AdminLoginPage() {
  return (
    <Container size="narrow" className="py-16 md:py-24">
      <div className="mx-auto max-w-sm">
        <h1 className="mb-8 text-4xl">Admin sign in</h1>
        <AdminLoginForm />
        <Suspense fallback={null}>
          <FirstTimeSetup />
        </Suspense>
      </div>
    </Container>
  );
}
