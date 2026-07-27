import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ContactButtons } from "@/components/contact-buttons";
import { ProductCard } from "@/components/product-card";
import { getProductBySlug, getProducts } from "@/lib/products";
import { formatVND } from "@/lib/format";

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};
  return {
    title: product.seo_title ?? product.name,
    description: product.seo_description ?? product.description,
    openGraph: product.cover_image ? { images: [product.cover_image] } : undefined,
  };
}

export default async function ProductDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const related = (await getProducts({ occasion: product.occasions[0]?.slug })).filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="mx-auto max-w-content px-5 py-10 md:px-10 md:py-14">
      <nav className="mb-8 text-[13px] text-clay">
        <Link href="/catalog" className="hover:text-ink">Catalogue</Link>
        <span className="mx-2">/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-2 md:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden rounded-sm bloom-placeholder">
          {product.cover_image && (
            <Image src={product.cover_image} alt={product.name} fill className="object-cover" priority sizes="(min-width: 768px) 50vw, 100vw" />
          )}
        </div>

        <div className="md:sticky md:top-28 md:self-start">
          <p className="eyebrow">{product.categories.map((c) => c.name).join(" · ")}</p>
          <h1 className="mt-3 font-display text-4xl tracking-tightest">{product.name}</h1>
          <p className="mt-4 font-mono text-lg text-ink/80">{formatVND(product.price)}</p>

          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-clay">{product.description}</p>

          {product.occasions.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {product.occasions.map((o) => (
                <span key={o.id} className="rounded-full border hairline px-3 py-1 text-[12px] text-clay">
                  {o.name}
                </span>
              ))}
            </div>
          )}

          <div className="mt-10 border-t hairline pt-8">
            <p className="text-[13px] text-clay">
              Chụp lại màn hình mẫu hoa này và gửi cho Meehoa để đặt — kèm ngày giao và lời nhắn bạn muốn gửi gắm.
            </p>
            <div className="mt-5">
              <ContactButtons />
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-24">
          <p className="eyebrow">Có thể bạn cũng thích</p>
          <h2 className="mt-3 font-display text-2xl tracking-tightest">Mẫu hoa liên quan</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
