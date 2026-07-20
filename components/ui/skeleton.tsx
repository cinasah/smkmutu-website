import { cn } from "@/lib/utils";

/** Loading skeleton block with shimmer animation. */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("skeleton rounded-2xl", className)}
    />
  );
}

/** Card-shaped skeleton used by route loading states. */
export function CardSkeleton() {
  return (
    <div className="space-y-4 rounded-3xl border border-line bg-white p-5">
      <Skeleton className="aspect-4/3 w-full" />
      <Skeleton className="h-4 w-1/3" />
      <Skeleton className="h-6 w-full" />
      <Skeleton className="h-4 w-2/3" />
    </div>
  );
}
