import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="border-t hairline bg-linen">
      <div className="mx-auto max-w-content px-5 py-16 md:px-10 md:py-20">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl tracking-tightest">Meehoa</p>
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-clay">
              Hoa tươi được tuyển chọn và kết theo phong cách tối giản, tinh tế — cho những khoảnh khắc đáng nhớ.
            </p>
          </div>

          <div>
            <p className="eyebrow">Điều hướng</p>
            <ul className="mt-4 space-y-3 text-[15px]">
              <li><Link href="/catalog" className="hover:text-moss">Catalogue</Link></li>
              <li><Link href="/about" className="hover:text-moss">Về Meehoa</Link></li>
              <li><Link href="/contact" className="hover:text-moss">Liên hệ</Link></li>
            </ul>
          </div>

          <div>
            <p className="eyebrow">Liên hệ đặt hoa</p>
            <ul className="mt-4 space-y-3 text-[15px]">
              <li><a href={siteConfig.zaloUrl} target="_blank" rel="noopener noreferrer" className="hover:text-moss">Zalo</a></li>
              <li><a href={siteConfig.messengerUrl} target="_blank" rel="noopener noreferrer" className="hover:text-moss">Messenger</a></li>
              <li><a href={siteConfig.hotlineHref} className="hover:text-moss">{siteConfig.hotline}</a></li>
              <li><a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-moss">Instagram</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-4 border-t hairline pt-6 text-[13px] text-clay md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Meehoa. All rights reserved.</p>
          <Link href="/admin" className="hover:text-moss">Quản trị</Link>
        </div>
      </div>
    </footer>
  );
}
