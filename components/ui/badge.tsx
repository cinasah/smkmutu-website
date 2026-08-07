import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full font-semibold",
  {
    variants: {
      variant: {
        /* Chip standar sistem baru: `background:#F1F3F8; color:#1B2A6B`
           (kode jurusan di Program.dc.html, nilai akreditasi di Tentang). */
        primary: "bg-mist text-primary-900",
        gold: "bg-gold-300 text-primary-800",
        outline: "border border-line bg-white text-slate-blue",
        /* Solid chip for labels placed over imagery — no backdrop-filter,
           so it doesn't repaint every scroll frame (docs/DESIGN_BIBLE.md §4.1). */
        overlay: "bg-white text-primary-800 shadow-soft",
        success: "bg-success-50 text-success",
        warning: "bg-gold-300 text-primary-800",
        danger: "bg-danger-50 text-danger",
      },
      size: {
        sm: "px-3 py-1 text-[11.5px]",
        md: "px-3.5 py-1.5 text-[13px]",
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
