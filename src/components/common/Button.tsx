import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps } from "react";
import { cn } from "@/utils/cn";

type Variant = "primary" | "secondary" | "ghost" | "inverse";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium uppercase tracking-[0.14em] transition-all duration-300 ease-[var(--ease-soft)] disabled:cursor-not-allowed disabled:opacity-40 select-none";

const variants: Record<Variant, string> = {
  primary: "bg-black text-white border border-black hover:bg-lavender-deep hover:border-lavender-deep hover:shadow-lg hover:shadow-lavender/40 active:scale-[0.98]",
  secondary: "bg-white text-black border border-lavender hover:bg-lavender-soft hover:border-lavender-deep active:scale-[0.98]",
  ghost: "bg-transparent text-black border border-transparent underline-offset-4 hover:underline",
  inverse: "bg-white text-plum border border-white hover:bg-lavender hover:border-lavender hover:text-black active:scale-[0.98]",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[11px]",
  md: "h-12 px-6 text-xs",
  lg: "h-14 px-8 text-xs",
};

interface StyleProps {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
}

export function buttonClasses({ variant = "primary", size = "md", fullWidth }: StyleProps = {}, className?: string) {
  return cn(base, variants[variant], sizes[size], fullWidth && "w-full", className);
}

export function Button({
  variant,
  size,
  fullWidth,
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & StyleProps) {
  return <button type={type} className={buttonClasses({ variant, size, fullWidth }, className)} {...props} />;
}

export function ButtonLink({ variant, size, fullWidth, className, ...props }: ComponentProps<typeof Link> & StyleProps) {
  return <Link className={buttonClasses({ variant, size, fullWidth }, className)} {...props} />;
}
