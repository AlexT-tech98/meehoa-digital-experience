import Link from "next/link";
import Image from "next/image";
import { ContactButtons } from "@/components/contact-buttons";
import { ProductCard } from "@/components/product-card";
import { getProducts } from "@/lib/products";
import { occasions } from "@/lib/mock-data";

export default async function HomePage() {
  const featured = (await getProducts({ sort: "featured" })).slice(0, 4);

  return (
    <>
      {/* Hero — editorial, asymmetric, image-led */}
      <section className="mx-auto max-w-content px-5 pb-14 pt-10 md:px-10 md:pb-24 md:pt-16">
        <div className="grid gap-8 md:grid-cols-12 md:gap-6">
          <div className="md:col-span-5 md:pt-10">
            <p className="eyebrow">Meehoa · Tiệm hoa</p>
            <h1 className="mt-5 font-display text-[42px] leading-[1.05] tracking-tightest md:text-[56px]">
              Hoa tươi,
              <br />
              kể chuyện
              <br />
              bằng sự tĩnh lặng.
            </h1>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-clay">
              Mỗi bó hoa của Meehoa được tuyển chọn và kết thủ công, dành cho những khoảnh khắc
              không cần nhiều lời — sinh nhật, kỷ niệm, hay một ngày muốn được dịu dàng hơn.
            </p>
            <div className="mt-9">
              <ContactButtons />
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-linen md:aspect-[16/11]">
              <Image
                src="/images/hero-floral.svg"
                alt="Thiết kế hoa theo phong cách tinh tế của Meehoa"
                fill
                priority
                sizes="(min-width: 768px) 58vw, 100vw"
                className="object-cover"
              />
              <div className="absolute bottom-4 left-4 rounded-full bg-paper/90 px-4 py-2 font-mono text-[10px] uppercase tracking-widest2 text-ink backdrop-blur">
                Thiết kế thủ công · Theo mùa
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Occasion rail */}
      <section className="border-y hairline bg-linen py-10">
        <div className="mx-auto max-w-content px-5 md:px-10">
          <p className="eyebrow">Đặt hoa theo dịp</p>
          <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
            {occasions.map((o) => (
              <Link
                key={o.id}
                href={{ pathname: "/catalog", query: { occasion: o.slug } }}
                className="whitespace-nowrap rounded-full border hairline bg-cream px-4 py-2 text-[13px] text-ink transition-colors duration-300 hover:border-ink"
              >
                {o.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured catalogue */}
      <section className="mx-auto max-w-content px-5 py-16 md:px-10 md:py-24">
        <div className="flex items-end justify-between">
          <div>
            <p className="eyebrow">Tuyển chọn</p>
            <h2 className="mt-3 font-display text-3xl tracking-tightest md:text-4xl">Nổi bật tuần này</h2>
          </div>
          <Link href="/catalog" className="hidden text-[13px] uppercase tracking-widest2 text-clay hover:text-ink md:block">
            Xem tất cả →
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
          {featured.map((p, i) => (
            <ProductCard key={p.id} product={p} priority={i < 2} />
          ))}
        </div>

        <Link href="/catalog" className="mt-10 block text-center text-[13px] uppercase tracking-widest2 text-clay md:hidden">
          Xem tất cả →
        </Link>
      </section>


      {/* How to order */}
      <section className="border-t hairline bg-paper py-16 md:py-24">
        <div className="mx-auto max-w-content px-5 md:px-10">
          <div className="max-w-xl">
            <p className="eyebrow">Đặt hoa thật đơn giản</p>
            <h2 className="mt-3 font-display text-3xl tracking-tightest md:text-4xl">Chọn mẫu, chụp màn hình, gửi Meehoa.</h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              ["01", "Xem catalogue", "Lọc theo dịp, kiểu hoa, tông màu và ngân sách phù hợp."],
              ["02", "Chọn mẫu yêu thích", "Mở trang chi tiết và chụp lại màn hình mẫu hoa bạn chọn."],
              ["03", "Gửi Meehoa tư vấn", "Gửi ảnh qua Zalo kèm ngày nhận, ngân sách và lời nhắn."],
            ].map(([no, title, desc]) => (
              <div key={no} className="rounded-sm border hairline bg-cream p-6">
                <p className="font-mono text-[11px] text-clay">{no}</p>
                <h3 className="mt-6 font-display text-xl tracking-tightest">{title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-clay">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand statement */}
      <section className="border-t hairline bg-ink py-20 text-paper md:py-28">
        <div className="mx-auto max-w-content px-5 md:px-10">
          <p className="eyebrow text-paper/50">Về Meehoa</p>
          <p className="mt-5 max-w-2xl font-display text-2xl leading-snug tracking-tightest md:text-4xl">
            Chúng tôi tin rằng một bó hoa đẹp không cần rực rỡ — chỉ cần đúng người nhận,
            đúng khoảnh khắc.
          </p>
          <Link
            href="/about"
            className="mt-8 inline-block border-b border-paper/40 pb-1 text-[13px] uppercase tracking-widest2 transition-colors duration-300 hover:border-paper"
          >
            Câu chuyện Meehoa
          </Link>
        </div>
      </section>
    </>
  );
}
