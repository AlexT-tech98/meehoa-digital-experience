import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { formatVND } from "@/lib/format";

export function ProductCard({ product, priority = false }: { product: Product; priority?: boolean }) {
  return (
    <Link href={`/product/${product.slug}` as never} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm bloom-placeholder">
        {product.cover_image && (
          <Image
            src={product.cover_image}
            alt={product.name}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
          />
        )}
        {product.featured && (
          <span className="absolute left-3 top-3 rounded-full bg-paper/90 px-3 py-1 text-[10px] uppercase tracking-widest2 text-ink">
            Nổi bật
          </span>
        )}
      </div>
      <div className="mt-3.5 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-[17px] leading-snug tracking-tightest">{product.name}</h3>
          <p className="mt-1 text-[13px] text-clay">
            {product.occasions.slice(0, 2).map((o) => o.name).join(" · ")}
          </p>
        </div>
        <p className="font-mono text-[13px] text-ink/80">{formatVND(product.price)}</p>
      </div>
    </Link>
  );
}
