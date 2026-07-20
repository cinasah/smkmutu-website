import { cn } from "@/lib/utils";
import { Reveal } from "@/components/shared/reveal";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}

/** Consistent section header: eyebrow chip, title, optional description. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  dark = false,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <p
        className={cn(
          "eyebrow mb-4",
          dark ? "text-gold-400" : "text-gold-600"
        )}
      >
        {eyebrow}
      </p>
      <h2 className={cn("heading-2", dark ? "text-white" : "text-ink")}>
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "body-lg mt-5",
            dark ? "text-primary-100/85" : "text-slate-blue"
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
