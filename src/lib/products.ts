import "server-only";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { products as mockProducts, categories as mockCategories, occasions as mockOccasions, tones as mockTones } from "@/lib/mock-data";
import type { CatalogFilters, Product } from "@/lib/types";

// NOTE: reads use the `catalog_products` view (see supabase/migrations/0001_init.sql),
// which pre-joins categories/occasions/tones as JSON arrays so the site never does
// N+1 queries for the catalog grid.

export async function getProducts(filters: CatalogFilters = {}): Promise<Product[]> {
  if (!isSupabaseConfigured) return filterMock(filters);

  const supabase = await createClient();
  let query = supabase.from("catalog_products").select("*").eq("status", "published");

  if (filters.occasion) query = query.contains("occasion_slugs", [filters.occasion]);
  if (filters.category) query = query.contains("category_slugs", [filters.category]);
  if (filters.tone) query = query.contains("tone_slugs", [filters.tone]);
  if (filters.budgetMax) query = query.lte("price", filters.budgetMax);
  if (filters.query) query = query.ilike("name", `%${filters.query}%`);

  switch (filters.sort) {
    case "price_asc":
      query = query.order("price", { ascending: true });
      break;
    case "price_desc":
      query = query.order("price", { ascending: false });
      break;
    case "newest":
      query = query.order("created_at", { ascending: false });
      break;
    default:
      query = query.order("featured", { ascending: false }).order("sort_order", { ascending: true });
  }

  const { data, error } = await query;
  if (error) {
    console.error("getProducts:", error.message);
    return filterMock(filters);
  }
  return data as unknown as Product[];
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!isSupabaseConfigured) return mockProducts.find((p) => p.slug === slug) ?? null;

  const supabase = await createClient();
  const { data, error } = await supabase
    .from("catalog_products")
    .select("*")
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (error) {
    console.error("getProductBySlug:", error.message);
    return null;
  }
  return data as unknown as Product | null;
}

// Admin-only: returns every product regardless of status. Relies on the
// "admins read all products" RLS policy — the caller must be signed in as
// an admin_users row, which /admin routes already enforce via middleware.
export async function getAllProductsForAdmin(): Promise<Product[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("catalog_products")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("getAllProductsForAdmin:", error.message);
    return [];
  }
  return data as unknown as Product[];
}

export async function getProductByIdForAdmin(id: string): Promise<Product | null> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("catalog_products").select("*").eq("id", id).maybeSingle();
  if (error) {
    console.error("getProductByIdForAdmin:", error.message);
    return null;
  }
  return data as unknown as Product | null;
}

export async function getFilterOptions() {
  if (!isSupabaseConfigured) {
    return { categories: mockCategories, occasions: mockOccasions, tones: mockTones };
  }
  const supabase = await createClient();
  const [{ data: categories }, { data: occasions }, { data: tones }] = await Promise.all([
    supabase.from("categories").select("*").order("sort_order"),
    supabase.from("occasions").select("*").order("name"),
    supabase.from("color_tones").select("*").order("name"),
  ]);
  return {
    categories: categories ?? mockCategories,
    occasions: occasions ?? mockOccasions,
    tones: tones ?? mockTones,
  };
}

function filterMock(filters: CatalogFilters): Product[] {
  let result = [...mockProducts];
  if (filters.occasion) result = result.filter((p) => p.occasions.some((o) => o.slug === filters.occasion));
  if (filters.category) result = result.filter((p) => p.categories.some((c) => c.slug === filters.category));
  if (filters.tone) result = result.filter((p) => p.tones.some((t) => t.slug === filters.tone));
  if (filters.budgetMax) result = result.filter((p) => p.price <= filters.budgetMax!);
  if (filters.query) result = result.filter((p) => p.name.toLowerCase().includes(filters.query!.toLowerCase()));

  switch (filters.sort) {
    case "price_asc":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price_desc":
      result.sort((a, b) => b.price - a.price);
      break;
    case "newest":
      result.sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at));
      break;
    default:
      result.sort((a, b) => Number(b.featured) - Number(a.featured) || a.sort_order - b.sort_order);
  }
  return result;
}
