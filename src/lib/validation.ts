/**
 * Shared form validation used on both the client (instant feedback)
 * and in the API route handlers (never trust the client).
 */

export type FieldErrors<T extends string> = Partial<Record<T, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+()\-\s\d]{7,20}$/;
const POSTAL_PATTERN = /^[A-Za-z0-9\-\s]{3,10}$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

function required(value: string | undefined, label: string): string | undefined {
  return value && value.trim().length > 0 ? undefined : `${label} is required.`;
}

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

/* ---------- Newsletter ---------- */

export function validateNewsletter(input: { email?: unknown }): FieldErrors<"email"> {
  const email = asString(input.email);
  if (!email.trim()) return { email: "Please enter your email address." };
  if (!isValidEmail(email)) return { email: "Please enter a valid email address." };
  return {};
}

/* ---------- Contact ---------- */

export type ContactField = "name" | "email" | "subject" | "message";
export type ContactInput = Record<ContactField, string>;

export function validateContact(input: Partial<Record<ContactField, unknown>>): FieldErrors<ContactField> {
  const values = {
    name: asString(input.name),
    email: asString(input.email),
    subject: asString(input.subject),
    message: asString(input.message),
  };
  const errors: FieldErrors<ContactField> = {};
  errors.name = required(values.name, "Name") ?? (values.name.trim().length < 2 ? "Name is too short." : undefined);
  errors.email = required(values.email, "Email") ?? (isValidEmail(values.email) ? undefined : "Please enter a valid email address.");
  errors.subject = required(values.subject, "Subject");
  errors.message =
    required(values.message, "Message") ??
    (values.message.trim().length < 10 ? "Message should be at least 10 characters." : undefined);
  return stripEmpty(errors);
}

/* ---------- Checkout ---------- */

export type CheckoutField =
  | "email"
  | "firstName"
  | "lastName"
  | "address"
  | "city"
  | "state"
  | "postalCode"
  | "country"
  | "phone";
export type CheckoutInput = Record<CheckoutField, string> & { apartment?: string };

export function validateCheckout(input: Partial<Record<CheckoutField, unknown>>): FieldErrors<CheckoutField> {
  const v = (key: CheckoutField) => asString(input[key]);
  const errors: FieldErrors<CheckoutField> = {
    email: required(v("email"), "Email") ?? (isValidEmail(v("email")) ? undefined : "Please enter a valid email address."),
    firstName: required(v("firstName"), "First name"),
    lastName: required(v("lastName"), "Last name"),
    address: required(v("address"), "Address"),
    city: required(v("city"), "City"),
    state: required(v("state"), "State / Region"),
    postalCode:
      required(v("postalCode"), "Postal code") ??
      (POSTAL_PATTERN.test(v("postalCode").trim()) ? undefined : "Please enter a valid postal code."),
    country: required(v("country"), "Country"),
    phone:
      required(v("phone"), "Phone") ?? (PHONE_PATTERN.test(v("phone").trim()) ? undefined : "Please enter a valid phone number."),
  };
  return stripEmpty(errors);
}

function stripEmpty<T extends string>(errors: FieldErrors<T>): FieldErrors<T> {
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => Boolean(message))) as FieldErrors<T>;
}

export function hasErrors(errors: Record<string, string | undefined>): boolean {
  return Object.values(errors).some(Boolean);
}
