import { getFilterOptions } from "@/lib/products";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { TaxonomyPanel } from "./taxonomy-panel";

export default async function CategoriesAdminPage() {
  if (!isSupabaseConfigured) {
    return (
      <div className="p-6 md:p-10">
        <p className="eyebrow">Quản lý</p>
        <h1 className="mt-2 font-display text-3xl tracking-tightest">Danh mục</h1>
        <p className="mt-6 max-w-md text-[14px] text-clay">Chưa kết nối Supabase — xem README mục &quot;Setup Supabase&quot;.</p>
      </div>
    );
  }

  const { categories, occasions, tones } = await getFilterOptions();

  return (
    <div className="p-6 md:p-10">
      <p className="eyebrow">Quản lý</p>
      <h1 className="mt-2 font-display text-3xl tracking-tightest">Danh mục</h1>
      <p className="mt-2 max-w-lg text-[14px] text-clay">
        Đây là các nhóm dùng để lọc catalogue. Xoá một mục sẽ tự động gỡ khỏi mọi sản phẩm đang gán.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <TaxonomyPanel title="Danh mục sản phẩm" table="categories" items={categories} />
        <TaxonomyPanel title="Dịp" table="occasions" items={occasions} />
        <TaxonomyPanel title="Tông màu" table="color_tones" items={tones} withHex />
      </div>
    </div>
  );
}
