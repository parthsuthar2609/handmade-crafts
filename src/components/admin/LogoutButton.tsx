"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/common/Button";
import { postJson } from "@/lib/api-client";

export function LogoutButton() {
  const router = useRouter();

  async function signOut() {
    const result = await postJson("/api/admin/logout", {});
    if (!result.ok) return;
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <Button variant="secondary" onClick={signOut}>
      Sign out
    </Button>
  );
}
