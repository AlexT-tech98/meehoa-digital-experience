"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { productFormSchema, type ProductFormValues } from "@/lib/validation/product";
import type { Category, Occasion, ColorTone, Product } from "@/lib/types";
import { createProduct, updateProduct } from "./actions";

function slugify(input: string) {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function ProductForm({
  product,
  categories,
  occasions,
  tones,
}: {
  product?: Product;
  categories: Category[];
  occasions: Occasion[];
  tones: ColorTone[];
}) {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: product
      ? {
          name: product.name,
          slug: product.slug,
          price: product.price,
          description: product.description,
          status: product.status,
          featured: product.featured,
          sort_order: product.sort_order,
          cover_image: product.cover_image ?? "",
          gallery: product.gallery,
          flower_types: product.flower_types,
          category_ids: product.categories.map((c) => c.id),
          occasion_ids: product.occasions.map((o) => o.id),
          tone_ids: product.tones.map((t) => t.id),
          seo_title: product.seo_title ?? "",
          seo_description: product.seo_description ?? "",
        }
      : {
          status: "draft",
          featured: false,
          sort_order: 0,
          gallery: [],
          flower_types: [],
          category_ids: [],
          occasion_ids: [],
          tone_ids: [],
        },
  });

  const name = watch("name");

  async function onSubmit(values: ProductFormValues) {
    setSubmitting(true);
    setServerError(null);
    const result = product ? await updateProduct(product.id, values) : await createProduct(values);
    // Server actions redirect() on success, which throws internally — so
    // reaching this line means an { error } was returned instead.
    if (result?.error) {
      setServerError(result.error);
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-2xl space-y-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Tên sản phẩm" error={errors.name?.message}>
          <input
            {...register("name")}
            onBlur={(e) => {
              if (!product) setValue("slug", slugify(e.target.value));
            }}
            className="input"
          />
        </Field>
        <Field label="Slug" error={errors.slug?.message}>
          <input {...register("slug")} className="input font-mono" />
        </Field>
        <Field label="Giá (VNĐ)" error={errors.price?.message}>
          <input type="number" {...register("price")} className="input font-mono" />
        </Field>
        <Field label="Thứ tự sắp xếp" error={errors.sort_order?.message}>
          <input type="number" {...register("sort_order")} className="input font-mono" />
        </Field>
      </div>

      <Field label="Mô tả" error={errors.description?.message}>
        <textarea {...register("description")} rows={4} className="input" />
      </Field>

      <Field label="Ảnh cover (URL từ Media Library)" error={errors.cover_image?.message}>
        <input {...register("cover_image")} placeholder="https://...supabase.co/storage/v1/object/public/media/..." className="input" />
      </Field>

      <Field label="Loại hoa (cách nhau bởi dấu phẩy)">
        <input
          defaultValue={product?.flower_types.join(", ") ?? ""}
          onChange={(e) =>
            setValue(
              "flower_types",
              e.target.value.split(",").map((s) => s.trim()).filter(Boolean)
            )
          }
          className="input"
          placeholder="Hồng, Baby, Cẩm chướng"
        />
      </Field>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <p className="text-[12px] uppercase tracking-widest2 text-clay">Trạng thái</p>
          <select {...register("status")} className="input mt-1.5">
            <option value="draft">Nháp</option>
            <option value="published">Đã đăng</option>
            <option value="archived">Lưu trữ</option>
          </select>
        </div>
        <label className="flex items-center gap-2 self-end pb-2.5">
          <input type="checkbox" {...register("featured")} className="h-4 w-4" />
          <span className="text-[14px]">Sản phẩm nổi bật</span>
        </label>
      </div>

      <CheckboxGroup label="Danh mục" name="category_ids" options={categories} register={register} />
      <CheckboxGroup label="Dịp" name="occasion_ids" options={occasions} register={register} />
      <CheckboxGroup label="Tông màu" name="tone_ids" options={tones} register={register} />

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="SEO title (tuỳ chọn)" error={errors.seo_title?.message}>
          <input {...register("seo_title")} className="input" placeholder={name} />
        </Field>
        <Field label="SEO description (tuỳ chọn)" error={errors.seo_description?.message}>
          <input {...register("seo_description")} className="input" />
        </Field>
      </div>

      {serverError && <p className="text-[13px] text-red-700">{serverError}</p>}

      <div className="flex gap-3 border-t hairline pt-6">
        <button
          type="submit"
          disabled={submitting}
          className="rounded-full bg-ink px-6 py-3 text-[13px] uppercase tracking-widest2 text-paper transition-colors duration-300 hover:bg-moss disabled:opacity-50"
        >
          {submitting ? "Đang lưu..." : product ? "Lưu thay đổi" : "Tạo sản phẩm"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/products")}
          className="rounded-full border hairline px-6 py-3 text-[13px] uppercase tracking-widest2 text-ink"
        >
          Huỷ
        </button>
      </div>

      <style jsx>{`
        .input {
          width: 100%;
          border-radius: 2px;
          border: 1px solid #e4ddcf;
          background: #fffdf9;
          padding: 0.6rem 0.9rem;
          font-size: 14px;
          outline: none;
        }
        .input:focus-visible {
          border-color: #1b1812;
        }
      `}</style>
    </form>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-[12px] uppercase tracking-widest2 text-clay">{label}</span>
      <div className="mt-1.5">{children}</div>
      {error && <span className="mt-1 block text-[12px] text-red-700">{error}</span>}
    </label>
  );
}

function CheckboxGroup<T extends { id: string; name: string }>({
  label,
  name,
  options,
  register,
}: {
  label: string;
  name: "category_ids" | "occasion_ids" | "tone_ids";
  options: T[];
  register: ReturnType<typeof useForm<ProductFormValues>>["register"];
}) {
  return (
    <div>
      <p className="text-[12px] uppercase tracking-widest2 text-clay">{label}</p>
      <div className="mt-2 flex flex-wrap gap-3">
        {options.map((opt) => (
          <label key={opt.id} className="flex items-center gap-1.5 rounded-full border hairline px-3 py-1.5 text-[13px]">
            <input type="checkbox" value={opt.id} {...register(name)} className="h-3.5 w-3.5" />
            {opt.name}
          </label>
        ))}
        {options.length === 0 && <span className="text-[13px] text-clay">Chưa có dữ liệu — thêm trong Danh mục.</span>}
      </div>
    </div>
  );
}
