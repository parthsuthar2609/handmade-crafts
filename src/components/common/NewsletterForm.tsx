"use client";

import { useId, useState, type FormEvent } from "react";
import { ArrowRight, Check } from "lucide-react";
import { postJson } from "@/lib/api-client";
import { validateNewsletter } from "@/lib/validation";
import { cn } from "@/utils/cn";

type Status = "idle" | "submitting" | "success" | "error";

export function NewsletterForm({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string>();
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const dark = tone === "dark";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const errors = validateNewsletter({ email });
    if (errors.email) {
      setError(errors.email);
      setStatus("idle");
      return;
    }
    setError(undefined);
    setStatus("submitting");
    const result = await postJson<{ email?: string }>("/api/newsletter", { email });
    if (result.ok) {
      setStatus("success");
      setMessage(result.message);
      setEmail("");
    } else {
      setStatus("error");
      setError(result.errors?.email);
      setMessage(result.message);
    }
  }

  if (status === "success") {
    return (
      <p role="status" className={cn("flex items-center gap-3 text-sm", dark ? "text-white" : "text-black", className)}>
        <Check className="size-4" aria-hidden /> {message}
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={cn("w-full", className)}>
      <label htmlFor={`${id}-email`} className="sr-only">
        Email address
      </label>
      <div
        className={cn(
          "flex items-stretch border-b transition-colors",
          dark ? "border-white/40 focus-within:border-white" : "border-black/30 focus-within:border-black",
          error && (dark ? "border-white" : "border-black"),
        )}
      >
        <input
          id={`${id}-email`}
          type="email"
          autoComplete="email"
          placeholder="Your email address"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (error) setError(undefined);
          }}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || status === "error" ? `${id}-msg` : undefined}
          className={cn(
            "min-w-0 flex-1 bg-transparent py-3 text-sm focus:outline-none",
            dark ? "text-white placeholder:text-white/50" : "text-black placeholder:text-graphite/60",
          )}
        />
        <button
          type="submit"
          disabled={status === "submitting"}
          className={cn(
            "group inline-flex items-center gap-2 pl-4 text-xs font-medium uppercase tracking-[0.14em] disabled:opacity-50",
            dark ? "text-white" : "text-black",
          )}
        >
          {status === "submitting" ? "Joining…" : "Subscribe"}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </button>
      </div>
      {(error || status === "error") && (
        <p id={`${id}-msg`} role="alert" className={cn("mt-2 text-xs", dark ? "text-white" : "text-black")}>
          {error ?? message}
        </p>
      )}
    </form>
  );
}
