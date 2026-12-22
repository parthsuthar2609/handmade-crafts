import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center border border-dashed border-line px-6 py-20 text-center">
      <span className="mb-6 flex size-16 items-center justify-center rounded-full bg-mist">
        <Icon className="size-6" strokeWidth={1.5} aria-hidden />
      </span>
      <h2 className="text-3xl">{title}</h2>
      {description && <p className="mt-3 max-w-md text-sm leading-relaxed text-graphite">{description}</p>}
      {action && <div className="mt-8">{action}</div>}
    </div>
  );
}
