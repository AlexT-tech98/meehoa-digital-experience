import { ModuleStub } from "@/components/admin/module-stub";

export default function SeoAdminPage() {
  return (
    <ModuleStub
      eyebrow="SEO"
      title="SEO"
      note="Quản lý title/description mặc định và override theo từng sản phẩm (đã có cột seo_title, seo_description trong bảng products). Sitemap.xml và robots.txt đã tự động sinh ở v0.1 (src/app/sitemap.ts, src/app/robots.ts)."
    />
  );
}
