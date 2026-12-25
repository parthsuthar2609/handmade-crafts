"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/common/Button";
import { TextField } from "@/components/common/FormField";
import { postJson } from "@/lib/api-client";

/** Shown only until the single admin account has been created. */
export function AdminSetupForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [again, setAgain] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password !== again) return setError("The two passwords don't match.");
    setBusy(true);
    setError("");
    const result = await postJson("/api/admin/setup", { name, password });
    setBusy(false);
    if (!result.ok) return setError(result.message);
    router.push("/admin");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <TextField id="new-name" label="Name" autoComplete="username" required value={name} onChange={(event) => setName(event.target.value)} />
      <TextField id="new-password" label="Password" type="password" autoComplete="new-password" hint="At least 8 characters." required value={password} onChange={(event) => setPassword(event.target.value)} />
      <TextField id="confirm-password" label="Confirm password" type="password" autoComplete="new-password" required value={again} onChange={(event) => setAgain(event.target.value)} />
      {error && (
        <p role="alert" className="border-2 border-black p-4 text-sm">
          {error}
        </p>
      )}
      <Button type="submit" size="lg" variant="secondary" fullWidth disabled={busy}>
        {busy ? "Creating…" : "Create admin"}
      </Button>
    </form>
  );
}
