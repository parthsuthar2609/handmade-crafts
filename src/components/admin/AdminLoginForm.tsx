"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/common/Button";
import { TextField } from "@/components/common/FormField";
import { postJson } from "@/lib/api-client";

export function AdminLoginForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const result = await postJson("/api/admin/login", { name, password });
    setBusy(false);
    if (!result.ok) return setError(result.message);
    setPassword("");
    router.push("/admin");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <TextField id="name" label="Name" autoComplete="username" required value={name} onChange={(event) => setName(event.target.value)} />
      <TextField id="password" label="Password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} />
      {error && (
        <p role="alert" className="border-2 border-black p-4 text-sm">
          {error}
        </p>
      )}
      <Button type="submit" size="lg" fullWidth disabled={busy}>
        {busy ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
