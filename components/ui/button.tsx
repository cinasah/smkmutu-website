import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/btn relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full font-semibold transition-all duration-300 focus-visible:outline-3 focus-visible:outline-gold-500 disabled:pointer-events-none disabled:opacity-60",
  {
    variants: {
      variant: {
        primary:
          "bg-primary-800 text-white shadow-card hover:-translate-y-0.5 hover:bg-primary-900 hover:shadow-lift active:translate-y-0",
        gold: "bg-gold-400 text-primary-950 shadow-gold hover:-translate-y-0.5 hover:bg-gold-300 active:translate-y-0",
        outline:
          "border-2 border-primary-200 bg-white/70 text-primary-800 backdrop-blur hover:-translate-y-0.5 hover:border-primary-800 hover:bg-primary-50 active:translate-y-0",
        ghost: "text-primary-800 hover:bg-primary-50",
        "outline-light":
          "border-2 border-white/40 text-white backdrop-blur hover:-translate-y-0.5 hover:border-white hover:bg-white/10 active:translate-y-0",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-sm",
        lg: "h-13 px-8 text-base",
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
