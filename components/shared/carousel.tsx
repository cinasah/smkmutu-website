"use client";

import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Children,
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

interface CarouselProps {
  children: ReactNode;
  className?: string;
  /** Tailwind basis classes per slide, e.g. "basis-full md:basis-1/2". */
  slideClassName?: string;
  autoplay?: boolean;
  label: string;
}

/** Embla-powered carousel with arrows, dots, and optional autoplay. */
export function Carousel({
  children,
  className,
  slideClassName = "basis-full",
  autoplay = false,
  label,
}: CarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start" },
    autoplay ? [Autoplay({ delay: 5000, stopOnInteraction: true })] : []
  );
  const [selected, setSelected] = useState(0);
  // Derived at render time from the slide count we're already given — no
  // need to ask embla and setState for something we can compute directly
  // (also avoids a react-hooks/set-state-in-effect violation).
  const count = Children.count(children);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  const prev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const next = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <div className={cn("relative", className)} role="region" aria-label={label}>
      <div ref={emblaRef} className="overflow-hidden">
        <div className="-ml-6 flex touch-pan-y">
          {Children.map(children, (child) => (
            <div className={cn("min-w-0 shrink-0 grow-0 pl-6", slideClassName)}>
              {child}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={prev}
          aria-label="Slide sebelumnya"
          className="grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-white text-primary-800 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-800 hover:bg-primary-800 hover:text-white"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>

        <div className="flex gap-2" role="tablist" aria-label="Navigasi slide">
          {Array.from({ length: count }).map((_, i) => (
            <button
              key={i}
              type="button"
              role="tab"
              aria-selected={selected === i}
              aria-label={`Ke slide ${i + 1}`}
              onClick={() => emblaApi?.scrollTo(i)}
              className={cn(
                "h-2 cursor-pointer rounded-full transition-all duration-300",
                selected === i
                  ? "w-8 bg-primary-800"
                  : "w-2 bg-primary-200 hover:bg-primary-400"
              )}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Slide berikutnya"
          className="grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-white text-primary-800 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-800 hover:bg-primary-800 hover:text-white"
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
