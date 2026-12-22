"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { Check } from "lucide-react";
import { Button } from "@/components/common/Button";
import { SelectField, TextAreaField, TextField } from "@/components/common/FormField";
import { postJson } from "@/lib/api-client";
import { validateContact, type ContactField, type ContactInput, type FieldErrors } from "@/lib/validation";

const SUBJECTS = ["Order enquiry", "Product question", "Returns & exchanges", "Wholesale", "Artisan partnership", "Other"];
const empty: ContactInput = { name: "", email: "", subject: "", message: "" };

export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<FieldErrors<ContactField>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const next = { ...values, [event.target.name]: event.target.value };
    setValues(next);
    if (submitted) setErrors(validateContact(next));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }
    setStatus("submitting");
    const result = await postJson<FieldErrors<ContactField>>("/api/contact", values);
    setMessage(result.message);
    if (result.ok) {
      setStatus("success");
      setValues(empty);
      setSubmitted(false);
    } else {
      setStatus("error");
      if (result.errors) setErrors(result.errors);
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="flex flex-col items-start gap-4 border border-black p-8">
        <span className="flex size-12 items-center justify-center rounded-full bg-black text-white">
          <Check className="size-5" aria-hidden />
        </span>
        <h2 className="text-3xl">Message sent</h2>
        <p className="text-graphite">{message}</p>
        <Button variant="secondary" onClick={() => setStatus("idle")}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField id="name" label="Name" autoComplete="name" required value={values.name} onChange={handleChange} error={errors.name} />
        <TextField id="email" label="Email" type="email" autoComplete="email" required value={values.email} onChange={handleChange} error={errors.email} />
      </div>
      <SelectField id="subject" label="Subject" required options={SUBJECTS} placeholder="Choose a subject" value={values.subject} onChange={handleChange} error={errors.subject} />
      <TextAreaField id="message" label="Message" required value={values.message} onChange={handleChange} error={errors.message} placeholder="How can we help?" />
      {status === "error" && (
        <p role="alert" className="border-2 border-black p-4 text-sm">
          {message}
        </p>
      )}
      <Button type="submit" size="lg" disabled={status === "submitting"} className="w-full sm:w-auto">
        {status === "submitting" ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
