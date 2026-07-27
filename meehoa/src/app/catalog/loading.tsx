import { ProductGridSkeleton } from "@/components/product-grid-skeleton";

export default function CatalogLoading() {
  return (
    <div className="mx-auto max-w-content px-5 py-10 md:px-10 md:py-14">
      <div className="mb-8 h-10 w-40 animate-pulse rounded bg-mist" />
      <div className="mb-10 h-16 animate-pulse rounded bg-mist" />
      <ProductGridSkeleton />
    </div>
  );
}
