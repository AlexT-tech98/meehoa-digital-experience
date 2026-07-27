export type ProductStatus = "draft" | "published" | "archived";

export interface Category {
  id: string;
  name: string;
  slug: string;
  sort_order: number;
}

export interface Occasion {
  id: string;
  name: string;
  slug: string;
}

export interface ColorTone {
  id: string;
  name: string;
  slug: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  cover_image: string | null;
  gallery: string[];
  description: string;
  status: ProductStatus;
  sort_order: number;
  featured: boolean;
  created_at: string;
  categories: Category[];
  occasions: Occasion[];
  tones: ColorTone[];
  flower_types: string[];
  seo_title: string | null;
  seo_description: string | null;
}

export interface CatalogFilters {
  occasion?: string;
  category?: string;
  tone?: string;
  budgetMax?: number;
  sort?: "featured" | "newest" | "price_asc" | "price_desc";
  query?: string;
}
