import { CardSkeleton, Skeleton } from "@/components/ui/skeleton";

/** Route-level loading skeleton for the news section. */
export default function NewsLoading() {
  return (
    <div className="container-site pt-44 pb-24">
      <Skeleton className="h-10 w-64" />
      <Skeleton className="mt-4 h-5 w-96 max-w-full" />
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <CardSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
