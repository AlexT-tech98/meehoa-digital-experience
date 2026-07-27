import Link from "next/link";
import { Flower2 } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-content flex-col items-center px-5 py-32 text-center md:px-10">
      <Flower2 size={32} strokeWidth={1.25} className="text-moss" />
      <p className="mt-6 font-mono text-[13px] tracking-widest2 text-clay">404</p>
      <h1 className="mt-3 font-display text-3xl tracking-tightest md:text-4xl">Trang không tồn tại</h1>
      <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-clay">
        Có thể mẫu hoa này đã được cập nhật hoặc đường dẫn không còn đúng.
      </p>
      <Link
        href="/catalog"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[13px] uppercase tracking-widest2 text-paper transition-colors duration-300 hover:bg-moss"
      >
        Xem catalogue
      </Link>
    </div>
  );
}
