import { Phone, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function ContactButtons({ variant = "full" }: { variant?: "full" | "compact" }) {
  if (variant === "compact") {
    return (
      <a
        href={siteConfig.zaloUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13px] uppercase tracking-widest2 text-paper transition-colors duration-300 hover:bg-moss"
      >
        Đặt hoa qua Zalo
      </a>
    );
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <a
        href={siteConfig.zaloUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[13px] uppercase tracking-widest2 text-paper transition-colors duration-300 hover:bg-moss"
      >
        <MessageCircle size={16} strokeWidth={1.75} /> Zalo
      </a>
      <a
        href={siteConfig.messengerUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-full border hairline px-6 py-3.5 text-[13px] uppercase tracking-widest2 text-ink transition-colors duration-300 hover:border-ink"
      >
        <MessageCircle size={16} strokeWidth={1.75} /> Messenger
      </a>
      <a
        href={siteConfig.hotlineHref}
        className="inline-flex items-center justify-center gap-2 rounded-full border hairline px-6 py-3.5 text-[13px] uppercase tracking-widest2 text-ink transition-colors duration-300 hover:border-ink"
      >
        <Phone size={16} strokeWidth={1.75} /> {siteConfig.hotline}
      </a>
    </div>
  );
}
