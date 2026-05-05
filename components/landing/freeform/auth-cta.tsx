"use client";

import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Variant = "hero" | "primary" | "ghost" | "soft";

const variantClasses: Record<Variant, string> = {
  hero:
    "h-14 px-8 text-base rounded-full bg-rose text-white shadow-[0_8px_30px_-8px_oklch(0.645_0.2_12/0.55)] hover:shadow-[0_12px_40px_-8px_oklch(0.645_0.2_12/0.7)] hover:bg-rose-dark transition-all",
  primary:
    "h-12 px-6 rounded-full bg-rose text-white hover:bg-rose-dark shadow-md",
  ghost:
    "h-12 px-6 rounded-full bg-transparent text-foreground hover:bg-accent",
  soft:
    "h-12 px-6 rounded-full bg-rose-light/60 text-rose-dark hover:bg-rose-light dark:bg-rose/15 dark:text-rose-light",
};

export function AuthCTA({
  label,
  variant = "primary",
  withArrow = true,
  className,
}: {
  label: string;
  variant?: Variant;
  withArrow?: boolean;
  className?: string;
}) {
  return (
    <Button
      asChild
      className={cn(variantClasses[variant], "font-medium", className)}
    >
      <a href="#get-started">
        {label}
        {withArrow && <ArrowRight className="ml-2 h-4 w-4" />}
      </a>
    </Button>
  );
}
