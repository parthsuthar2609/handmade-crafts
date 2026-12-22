import type { ElementType, ReactNode } from "react";
import { cn } from "@/utils/cn";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  size?: "default" | "narrow";
}

export function Container({ children, className, as: Component = "div", size = "default" }: ContainerProps) {
  return (
    <Component
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-10",
        size === "narrow" ? "max-w-3xl" : "max-w-[1400px]",
        className,
      )}
    >
      {children}
    </Component>
  );
}
