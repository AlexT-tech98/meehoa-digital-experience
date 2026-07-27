import { Flower2 } from "lucide-react";

export function EmptyState({
  title = "Chưa có sản phẩm phù hợp",
  description = "Thử bỏ bớt bộ lọc, hoặc liên hệ Meehoa để được tư vấn mẫu hoa theo yêu cầu riêng.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-sm border hairline bg-cream px-6 py-24 text-center">
      <Flower2 size={28} strokeWidth={1.25} className="text-moss" />
      <p className="mt-5 font-display text-xl">{title}</p>
      <p className="mt-2 max-w-sm text-[14px] leading-relaxed text-clay">{description}</p>
    </div>
  );
}
