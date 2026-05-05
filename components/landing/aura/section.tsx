import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type SectionProps = {
  id?: string;
  eyebrow?: string;
  className?: string;
  children: ReactNode;
};

export function Section({ id, className, children }: SectionProps) {
  return (
    <section
      id={id}
      className={cn("mx-auto max-w-5xl px-6 py-24 md:py-32", className)}
    >
      {children}
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-6 text-xs font-medium uppercase tracking-[0.22em] text-rose-dark dark:text-rose">
      {children}
    </p>
  );
}
