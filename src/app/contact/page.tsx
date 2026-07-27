import type { Metadata } from "next";
import { MessageCircle, Phone, Instagram } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Liên hệ",
  description: "Liên hệ Meehoa qua Zalo, Messenger hoặc hotline để đặt hoa.",
};

const channels = [
  {
    icon: MessageCircle,
    title: "Zalo",
    body: "Cách nhanh nhất — gửi ảnh chụp mẫu hoa và thông tin giao hàng.",
    href: siteConfig.zaloUrl,
    cta: "Mở Zalo",
  },
  {
    icon: MessageCircle,
    title: "Messenger",
    body: "Nhắn tin qua Facebook nếu bạn quen dùng Messenger hơn.",
    href: siteConfig.messengerUrl,
    cta: "Mở Messenger",
  },
  {
    icon: Phone,
    title: "Hotline",
    body: "Gọi trực tiếp cho đơn gấp hoặc cần tư vấn nhanh.",
    href: siteConfig.hotlineHref,
    cta: siteConfig.hotline,
  },
  {
    icon: Instagram,
    title: "Instagram",
    body: "Xem thêm mẫu hoa và câu chuyện hằng ngày của Meehoa.",
    href: siteConfig.instagram,
    cta: "@meehoasg",
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-content px-5 py-14 md:px-10 md:py-24">
      <div className="max-w-xl">
        <p className="eyebrow">Liên hệ</p>
        <h1 className="mt-4 font-display text-4xl tracking-tightest md:text-5xl">Đặt hoa cùng Meehoa</h1>
        <p className="mt-6 text-[15px] leading-relaxed text-clay">
          Website chỉ là nơi để bạn xem mẫu — mọi đơn hàng được lên trực tiếp qua Zalo, Messenger
          hoặc hotline, để Meehoa có thể trao đổi chi tiết về ngày giao, lời nhắn và mẫu hoa bạn thích.
        </p>
      </div>

      <div className="mt-14 grid gap-px overflow-hidden rounded-sm border hairline sm:grid-cols-2">
        {channels.map(({ icon: Icon, title, body, href, cta }) => (
          <a
            key={title}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between gap-8 bg-cream p-8 transition-colors duration-300 hover:bg-linen"
          >
            <div>
              <Icon size={20} strokeWidth={1.5} className="text-moss" />
              <p className="mt-4 font-display text-xl">{title}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-clay">{body}</p>
            </div>
            <span className="text-[13px] uppercase tracking-widest2 text-ink group-hover:text-moss">
              {cta} →
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
