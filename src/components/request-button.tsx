"use client";

import * as React from "react";
import { Button, type buttonVariants } from "@/components/ui/button";
import type { VariantProps } from "class-variance-authority";
import { useSite } from "@/components/site-provider";

type Props = {
  subject: string;
  children: React.ReactNode;
  variant?: VariantProps<typeof buttonVariants>["variant"];
  size?: VariantProps<typeof buttonVariants>["size"];
  className?: string;
};

export function RequestButton({ subject, children, variant = "outline", size = "default", className }: Props) {
  const { openRequest } = useSite();
  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={className}
      onClick={() => openRequest(subject)}
    >
      {children}
    </Button>
  );
}
