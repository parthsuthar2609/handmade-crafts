/** Monochrome social icons (lucide-react no longer ships brand marks). */
export function SocialIcon({ name, className = "size-4" }: { name: string; className?: string }) {
  const common = { className, "aria-hidden": true, fill: "none", stroke: "currentColor", strokeWidth: 1.6, viewBox: "0 0 24 24" } as const;
  switch (name.toLowerCase()) {
    case "instagram":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
        </svg>
      );
    case "facebook":
      return (
        <svg {...common}>
          <path d="M16 3h-2.5A3.5 3.5 0 0 0 10 6.5V10H7.5v3.5H10V21h3.5v-7.5H16l.5-3.5h-3V7.5a1 1 0 0 1 1-1H16z" />
        </svg>
      );
    case "pinterest":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M11 8.5c2.5-1 5 .5 4.5 3s-2.5 3-3.5 2.5M12.5 11l-2.5 10" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
  }
}
