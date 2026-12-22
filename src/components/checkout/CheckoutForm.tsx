"use client";

import Image from "next/image";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { AlertCircle, Lock, ShoppingBag } from "lucide-react";
import { OrderSummary } from "@/components/cart/OrderSummary";
import { Button, ButtonLink } from "@/components/common/Button";
import { EmptyState } from "@/components/common/EmptyState";
import { SelectField, TextField } from "@/components/common/FormField";
import { CartSkeleton } from "@/components/cart/CartView";
import { useCart } from "@/context/CartContext";
import { postJson } from "@/lib/api-client";
import { formatVariant } from "@/lib/cart";
import { validateCheckout, type CheckoutField, type FieldErrors } from "@/lib/validation";
import { formatPrice } from "@/utils/format";

const COUNTRIES = ["United States", "Canada", "United Kingdom", "Australia", "India", "Germany", "France", "Other"];

const initialValues: Record<CheckoutField | "apartment", string> = {
  email: "",
  firstName: "",
  lastName: "",
  address: "",
  apartment: "",
  city: "",
  state: "",
  postalCode: "",
  country: "",
  phone: "",
};

type Status = "idle" | "submitting" | "blocked" | "error";

export function CheckoutForm() {
  const { items, isHydrated } = useCart();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<FieldErrors<CheckoutField>>({});
  const [touched, setTouched] = useState<Partial<Record<CheckoutField, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  if (!isHydrated) return <CartSkeleton />;

  if (items.length === 0) {
    return (
      <EmptyState
        icon={ShoppingBag}
        title="Nothing to check out"
        description="Your cart is empty. Add a few handmade pieces before checking out."
        action={<ButtonLink href="/products">Continue shopping</ButtonLink>}
      />
    );
  }

  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = event.target;
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name as CheckoutField]) setErrors(validateCheckout(next));
  }

  function handleBlur(event: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) {
    const name = event.target.name as CheckoutField;
    setTouched((current) => ({ ...current, [name]: true }));
    setErrors(validateCheckout(values));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateCheckout(values);
    setErrors(nextErrors);
    setTouched(Object.fromEntries(Object.keys(initialValues).map((key) => [key, true])));
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setStatus("submitting");
    const result = await postJson<FieldErrors<CheckoutField>>("/api/checkout", {
      customer: values,
      items: items.map((item) => ({ productId: item.productId, quantity: item.quantity, variant: item.variant })),
    });

    if (result.ok) {
      // A configured payment provider returns a redirect URL to its hosted payment page.
      if (result.redirectUrl) {
        window.location.assign(result.redirectUrl);
        return;
      }
    }
    if (result.errors) setErrors(result.errors);
    setMessage(result.message);
    setStatus(result.errors ? "error" : "blocked");
  }

  const fieldError = (name: CheckoutField) => (touched[name] ? errors[name] : undefined);
  const common = (name: CheckoutField) => ({
    id: name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    error: fieldError(name),
    required: true,
  });

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <form onSubmit={handleSubmit} noValidate className="space-y-12 lg:col-span-7" aria-describedby={message ? "checkout-message" : undefined}>
        <fieldset className="space-y-5">
          <legend className="mb-6 font-display text-3xl">Contact</legend>
          <TextField {...common("email")} label="Email" type="email" autoComplete="email" placeholder="you@example.com" />
          <TextField {...common("phone")} label="Phone" type="tel" autoComplete="tel" hint="For delivery updates only." />
        </fieldset>

        <fieldset className="space-y-5">
          <legend className="mb-6 font-display text-3xl">Shipping address</legend>
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField {...common("firstName")} label="First name" autoComplete="given-name" />
            <TextField {...common("lastName")} label="Last name" autoComplete="family-name" />
          </div>
          <TextField {...common("address")} label="Address" autoComplete="address-line1" />
          <TextField
            id="apartment"
            label="Apartment, suite, etc. (optional)"
            autoComplete="address-line2"
            value={values.apartment}
            onChange={handleChange}
          />
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField {...common("city")} label="City" autoComplete="address-level2" />
            <TextField {...common("state")} label="State / Region" autoComplete="address-level1" />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <TextField {...common("postalCode")} label="Postal code" autoComplete="postal-code" />
            <SelectField {...common("country")} label="Country" autoComplete="country-name" options={COUNTRIES} placeholder="Select a country" />
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-4 font-display text-3xl">Payment</legend>
          <div className="flex gap-4 border border-line bg-mist p-5 text-sm text-graphite">
            <Lock className="mt-0.5 size-4 shrink-0 text-black" aria-hidden />
            <p>
              You&apos;ll be redirected to our secure payment partner to complete your purchase. Card details are never
              entered or stored on this site.
            </p>
          </div>
        </fieldset>

        {message && (
          <div id="checkout-message" role="alert" className="flex gap-3 border-2 border-black p-5 text-sm">
            <AlertCircle className="mt-0.5 size-5 shrink-0" aria-hidden />
            <div>
              <p className="font-medium">{status === "blocked" ? "Order not placed" : "Please check your details"}</p>
              <p className="mt-1 text-graphite">{message}</p>
            </div>
          </div>
        )}

        <Button type="submit" size="lg" fullWidth disabled={status === "submitting"}>
          <Lock className="size-3.5" aria-hidden />
          {status === "submitting" ? "Processing…" : "Continue to payment"}
        </Button>
      </form>

      <div className="lg:col-span-5">
        <div className="space-y-6 lg:sticky lg:top-28">
          <section aria-labelledby="checkout-items-heading" className="border border-line p-6 md:p-8">
            <h2 id="checkout-items-heading" className="font-sans text-xs font-medium uppercase tracking-[0.2em]">
              In your cart
            </h2>
            <ul className="mt-6 space-y-5">
              {items.map((item) => (
                <li key={item.lineId} className="flex gap-4">
                  <div className="relative h-20 w-16 shrink-0 rounded-lg bg-mist">
                    <Image src={item.image} alt={item.imageAlt} fill sizes="64px" className="object-cover" />
                    <span className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full bg-black text-[10px] text-white">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-lg leading-snug">{item.name}</p>
                    {item.variant && <p className="text-xs text-graphite">{formatVariant(item.variant)}</p>}
                  </div>
                  <p className="text-sm">{formatPrice(item.price * item.quantity)}</p>
                </li>
              ))}
            </ul>
          </section>
          <OrderSummary title="Total" />
        </div>
      </div>
    </div>
  );
}
