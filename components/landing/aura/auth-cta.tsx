"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type AuthCtaProps = {
  size?: "default" | "sm" | "lg";
  className?: string;
  variant?: "default" | "outline" | "ghost" | "secondary";
  signedOutLabel?: string;
  signedInLabel?: string;
  withArrow?: boolean;
};

export function AuthCta({
  size = "lg",
  className,
  variant = "default",
  signedOutLabel = "Start free",
  withArrow = true,
}: AuthCtaProps) {
  const label = signedOutLabel;

  return (
    <a href="#get-started" aria-label={label}>
      <Button size={size} variant={variant} className={cn("gap-2", className)}>
        {label}
        {withArrow ? <ArrowRight className="h-4 w-4" /> : null}
      </Button>
    </a>
  );
}
