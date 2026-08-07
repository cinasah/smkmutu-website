import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Sistem navy/gold: kembali ke `rounded-full`. Keempat berkas desain
 * (Home/Tentang/Program/Layanan/SPMB.dc.html) memakai pil 999px tanpa
 * kecuali — aksi utama navy berisian, sekunder putih bergaris, dan gold-300
 * hanya di atas permukaan gelap.
 *
 * Nama variant tidak diubah supaya ~40 pemakaian di seluruh situs tidak perlu
 * disentuh; yang berubah cuma pemetaannya ke palet baru:
 *   primary → navy berisian      gold → gold-300
 *   outline → putih bergaris     ghost → navy tanpa isian
 * Kontras: putih di primary-800 15,9:1 · primary-800 di gold-300 12,4:1 ·
 * primary-800 di putih 16,8:1 — ketiganya lewat AA dengan lapang.
 */
const buttonVariants = cva(
  "group/btn relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full font-bold transition-[background-color,border-color,color,transform] duration-150 ease-soft focus-visible:outline-3 focus-visible:outline-gold-600 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        primary: "bg-primary-800 text-white hover:bg-primary-900",
        gold:
          "bg-gold-300 text-primary-800 hover:bg-white hover:shadow-[0_12px_26px_-14px_rgba(16,26,69,0.5)]",
        outline:
          "border border-line bg-white text-primary-800 hover:border-primary-800",
        ghost: "text-primary-800 hover:bg-mist",
        "outline-light":
          "border-[1.5px] border-white/40 text-white hover:bg-white/14",
      },
      size: {
        sm: "h-9 px-4.5 text-sm",
        md: "h-11.5 px-6 text-sm",
        lg: "h-13.5 px-7.5 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    href?: string;
    children: ReactNode;
  };

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, href, children, type, ...props }, ref) => {
    const classes = cn(buttonVariants({ variant, size }), className);

    if (href) {
      return (
        <Link href={href} className={classes}>
          {children}
        </Link>
      );
    }

    return (
      <button ref={ref} type={type ?? "button"} className={classes} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
