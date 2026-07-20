import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full font-semibold",
  {
    variants: {
      variant: {
        primary: "bg-primary-100 text-primary-900",
        gold: "bg-gold-100 text-gold-800",
        outline: "border border-line bg-white text-slate-blue",
        glass: "glass text-primary-900",
        dark: "bg-primary-950/60 text-white backdrop-blur",
      },
      size: {
        sm: "px-2.5 py-0.5 text-xs",
        md: "px-3.5 py-1 text-sm",
      },
    },
    defaultVariants: { variant: "primary", size: "sm" },
  }
);

type BadgeProps = HTMLAttributes<HTMLSpanElement> &
  VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, size }), className)} {...props} />
  );
}
