import type { Metadata } from "next";
import { ContactButtons } from "@/components/contact-buttons";

export const metadata: Metadata = {
  title: "Về Meehoa",
  description: "Câu chuyện thương hiệu Meehoa — hoa tươi tối giản, tinh tế.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-content px-5 py-14 md:px-10 md:py-24">
      <div className="max-w-2xl">
        <p className="eyebrow">Câu chuyện</p>
        <h1 className="mt-4 font-display text-4xl tracking-tightest md:text-5xl">Về Meehoa</h1>
        <p className="mt-8 text-[17px] leading-relaxed text-clay">
          Meehoa bắt đầu từ một niềm tin đơn giản: hoa đẹp nhất khi được kể bằng sự tiết chế,
          không phải bằng số lượng. Mỗi thiết kế được chọn lọc để tôn lên đường nét tự nhiên
          của từng loại hoa, thay vì che lấp chúng bằng phụ kiện rườm rà.
        </p>
        <p className="mt-5 text-[17px] leading-relaxed text-clay">
          Chúng tôi làm việc trực tiếp với nguồn hoa tươi mỗi ngày, kết hợp giữa hoa nhập khẩu
          và hoa nội địa theo mùa, để mỗi bó hoa gửi đi đều đúng vẹn cảm xúc — cho một lời chúc
          mừng, một lời xin lỗi, hay đơn giản là một ngày muốn được dịu dàng hơn.
        </p>
      </div>

      <div className="mt-16 aspect-[16/9] rounded-sm bloom-placeholder" />

      <div className="mt-16 grid gap-10 md:grid-cols-3">
        {[
          { title: "Tuyển chọn", body: "Mỗi mẫu hoa được thiết kế và duyệt trước khi lên catalogue." },
          { title: "Thủ công", body: "Kết hoa theo tay nghề nghệ nhân, không sản xuất hàng loạt." },
          { title: "Đúng hẹn", body: "Giao đúng ngày, đúng giờ — vì khoảnh khắc không chờ đợi." },
        ].map((item) => (
          <div key={item.title} className="border-t hairline pt-5">
            <p className="font-display text-xl">{item.title}</p>
            <p className="mt-2 text-[14px] leading-relaxed text-clay">{item.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-20 border-t hairline pt-10">
        <p className="font-display text-2xl tracking-tightest">Sẵn sàng đặt hoa?</p>
        <div className="mt-6">
          <ContactButtons />
        </div>
      </div>
    </div>
  );
}
