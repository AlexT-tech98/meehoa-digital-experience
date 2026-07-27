import { notFound } from "next/navigation";
import { getFilterOptions, getProductByIdForAdmin } from "@/lib/products";
import { ProductForm } from "../../product-form";

type Params = Promise<{ id: string }>;

export default async function EditProductPage({ params }: { params: Params }) {
  const { id } = await params;
  const [product, { categories, occasions, tones }] = await Promise.all([
    getProductByIdForAdmin(id),
    getFilterOptions(),
  ]);

  if (!product) notFound();

  return (
    <div className="p-6 md:p-10">
      <p className="eyebrow">Sản phẩm</p>
      <h1 className="mt-2 font-display text-3xl tracking-tightest">{product.name}</h1>
      <div className="mt-8">
        <ProductForm product={product} categories={categories} occasions={occasions} tones={tones} />
      </div>
    </div>
  );
}
