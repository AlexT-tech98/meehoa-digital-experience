import { getFilterOptions } from "@/lib/products";
import { ProductForm } from "../product-form";

export default async function NewProductPage() {
  const { categories, occasions, tones } = await getFilterOptions();

  return (
    <div className="p-6 md:p-10">
      <p className="eyebrow">Sản phẩm</p>
      <h1 className="mt-2 font-display text-3xl tracking-tightest">Thêm sản phẩm</h1>
      <div className="mt-8">
        <ProductForm categories={categories} occasions={occasions} tones={tones} />
      </div>
    </div>
  );
}
