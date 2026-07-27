import { Suspense } from "react";
import type { Metadata } from "next";
import { FilterBar } from "@/components/filter-bar";
import { ProductCard } from "@/components/product-card";
import { ProductGridSkeleton } from "@/components/product-grid-skeleton";
import { EmptyState } from "@/components/empty-state";
import { getFilterOptions, getProducts } from "@/lib/products";
import type { CatalogFilters } from "@/lib/types";

export const metadata: Metadata = {
  title: "Catalogue",
  description: "Toàn bộ mẫu hoa của Meehoa — lọc theo dịp, loại hoa, tông màu và ngân sách.",
};

type SearchParams = Promise<{ [key: string]: string | undefined }>;

export default async function CatalogPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const { categories, occasions, tones } = await getFilterOptions();

  return (
    <div className="mx-auto max-w-content px-5 py-10 md:px-10 md:py-14">
      <header className="mb-8">
        <p className="eyebrow">Catalogue</p>
        <h1 className="mt-3 font-display text-3xl tracking-tightest md:text-4xl">Tất cả mẫu hoa</h1>
      </header>

      <FilterBar occasions={occasions} categories={categories} tones={tones} />

      <div className="mt-10">
        <Suspense fallback={<ProductGridSkeleton />}>
          <CatalogGrid searchParams={sp} />
        </Suspense>
      </div>
    </div>
  );
}

async function CatalogGrid({ searchParams }: { searchParams: { [key: string]: string | undefined } }) {
  const filters: CatalogFilters = {
    occasion: searchParams.occasion,
    category: searchParams.category,
    tone: searchParams.tone,
    budgetMax: searchParams.budgetMax ? Number(searchParams.budgetMax) : undefined,
    sort: (searchParams.sort as CatalogFilters["sort"]) ?? "featured",
    query: searchParams.q,
  };

  const products = await getProducts(filters);

  if (products.length === 0) return <EmptyState />;

  return (
    <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
      {products.map((p, i) => (
        <ProductCard key={p.id} product={p} priority={i < 4} />
      ))}
    </div>
  );
}
