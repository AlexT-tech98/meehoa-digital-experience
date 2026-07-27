import { ModuleStub } from "@/components/admin/module-stub";

export default function HomepageBuilderPage() {
  return (
    <ModuleStub
      eyebrow="Tuỳ biến"
      title="Homepage Builder"
      note="Cho phép sắp xếp lại các khối trên trang chủ (hero, dịp nổi bật, sản phẩm nổi bật, câu chuyện thương hiệu) mà không cần code. Kiến trúc: bảng homepage_sections (JSON config + sort_order) trong Supabase. Giao diện kéo-thả sẽ triển khai ở v0.3."
    />
  );
}
