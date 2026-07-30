import { getIcon } from "@/lib/icon-map";
import { cn } from "@/lib/utils";
import type { ImageSpec } from "@/types";

/* Redesign sprint: flat tone fill, no gradient mesh. Each tone still reads as
   a distinct category (spiritual content vs. academic vs. facilities), but
   the surface itself no longer tries to look like a blurred photo — it reads
   as a placeholder, honestly, the same way MediaFrame does. */
const tones: Record<ImageSpec["tone"], { bg: string; icon: string; border: string }> = {
  blue: { bg: "bg-primary-700", icon: "text-white/30", border: "border-white/15" },
  gold: { bg: "bg-gold-400", icon: "text-primary-950/25", border: "border-primary-950/10" },
  sky: { bg: "bg-primary-100", icon: "text-primary-800/25", border: "border-primary-800/10" },
  sand: { bg: "bg-gold-700", icon: "text-white/30", border: "border-white/15" },
  night: { bg: "bg-primary-950", icon: "text-gold-400/30", border: "border-white/10" },
};

interface PlaceholderImageProps {
  spec: ImageSpec;
  className?: string;
  /** Hide the small label chip (e.g. for tiny avatars). */
  hideLabel?: boolean;
}

/**
 * Honest visual placeholder standing in for a real photo — a flat tone panel
 * with a category icon and label, not a gradient/blob mesh pretending to be
 * a photograph. Same visual language as MediaFrame (docs/PHOTOGRAPHY_GUIDE.md
 * §2); this variant adds the tone system the rest of the content layer
 * already keys off (`ImageSpec.tone`).
 */
export function PlaceholderImage({ spec, className, hideLabel }: PlaceholderImageProps) {
  const tone = tones[spec.tone];
  const Icon = spec.icon ? getIcon(spec.icon) : null;

  return (
    <div
      role="img"
      aria-label={spec.alt}
      title={`Deskripsi gambar: ${spec.prompt}`}
      className={cn(
        "relative isolate flex size-full items-center justify-center overflow-hidden border",
        tone.bg,
        tone.border,
        className
      )}
    >
      {Icon && (
        // eslint-disable-next-line react-hooks/static-components -- see ProgramCard in components/shared/cards.tsx for rationale.
        <Icon
          aria-hidden="true"
          className={cn("size-10 sm:size-14", tone.icon)}
          strokeWidth={1.25}
        />
      )}

      {spec.label && !hideLabel && (
        <span className="absolute bottom-3 left-3 rounded-md bg-white px-2.5 py-1 text-[11px] font-semibold tracking-wide text-ink shadow-soft">
          {spec.label}
        </span>
      )}
    </div>
  );
}
