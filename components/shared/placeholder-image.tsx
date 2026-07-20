import { getIcon } from "@/lib/icon-map";
import { cn } from "@/lib/utils";
import type { ImageSpec } from "@/types";

const tones: Record<ImageSpec["tone"], { bg: string; icon: string; deco: string }> = {
  blue: {
    bg: "from-primary-800 via-primary-700 to-primary-500",
    icon: "text-white/25",
    deco: "bg-gold-400/25",
  },
  gold: {
    bg: "from-gold-500 via-gold-400 to-gold-300",
    icon: "text-primary-950/20",
    deco: "bg-white/35",
  },
  sky: {
    bg: "from-primary-400 via-primary-300 to-primary-100",
    icon: "text-primary-900/20",
    deco: "bg-white/40",
  },
  sand: {
    bg: "from-gold-800 via-gold-700 to-gold-500",
    icon: "text-white/25",
    deco: "bg-gold-200/30",
  },
  night: {
    bg: "from-primary-950 via-primary-900 to-primary-700",
    icon: "text-gold-400/30",
    deco: "bg-gold-400/15",
  },
};

interface PlaceholderImageProps {
  spec: ImageSpec;
  className?: string;
  /** Hide the small label chip (e.g. for tiny avatars). */
  hideLabel?: boolean;
}

/**
 * Premium visual placeholder standing in for a real photo.
 * The full AI-generation prompt is preserved in `spec.prompt`
 * (also exposed via the `title` attribute for content editors).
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
        "relative isolate flex size-full items-center justify-center overflow-hidden bg-linear-to-br",
        tone.bg,
        className
      )}
    >
      {/* Decorative geometry */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute -top-12 -right-12 size-48 rounded-full blur-2xl",
          tone.deco
        )}
      />
      <div
        aria-hidden="true"
        className={cn(
          "absolute -bottom-16 -left-10 size-56 rounded-full blur-3xl",
          tone.deco
        )}
      />
      <svg
        aria-hidden="true"
        className="absolute inset-0 size-full opacity-[0.07]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="ph-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M28 0H0v28" fill="none" stroke="white" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#ph-grid)" />
      </svg>

      {Icon && (
        <Icon
          aria-hidden="true"
          className={cn("size-14 sm:size-20", tone.icon)}
          strokeWidth={1.2}
        />
      )}

      {spec.label && !hideLabel && (
        <span className="glass absolute bottom-3 left-3 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide text-primary-900">
          {spec.label}
        </span>
      )}
    </div>
  );
}
