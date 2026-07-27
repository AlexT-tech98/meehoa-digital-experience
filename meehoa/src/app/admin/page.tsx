import { getFilterOptions, getProducts } from "@/lib/products";

export default async function AdminDashboard() {
  const [products, { categories, occasions }] = await Promise.all([getProducts(), getFilterOptions()]);
  const featured = products.filter((p) => p.featured).length;

  const stats = [
    { label: "Sản phẩm đang hiển thị", value: products.length },
    { label: "Sản phẩm nổi bật", value: featured },
    { label: "Danh mục", value: categories.length },
    { label: "Dịp", value: occasions.length },
  ];

  return (
    <div className="p-6 md:p-10">
      <p className="eyebrow">Tổng quan</p>
      <h1 className="mt-2 font-display text-3xl tracking-tightest">Dashboard</h1>

      <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-sm border hairline bg-cream p-5">
            <p className="font-mono text-3xl">{s.value}</p>
            <p className="mt-1 text-[13px] text-clay">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-sm border hairline bg-cream p-6">
        <p className="font-display text-lg">Lộ trình CMS</p>
        <ul className="mt-3 space-y-2 text-[14px] text-clay">
          <li>✅ v0.1 — Website công khai, kiến trúc dữ liệu, khung Admin CMS, đăng nhập.</li>
          <li>✅ v0.2 — CRUD Sản phẩm &amp; Danh mục, Media Library (upload/copy URL/xoá).</li>
          <li>◻︎ v0.3 — Homepage Builder (kéo-thả sections), Site Settings trong CMS.</li>
          <li>◻︎ v0.4 — Users &amp; phân quyền, Activity Logs.</li>
          <li>◻︎ v0.5 — Import Center (kiến trúc sẵn: Instagram / Drive / CSV).</li>
          <li>◻︎ v1.0 — QA, seed dữ liệu thật, deploy production.</li>
        </ul>
      </div>
    </div>
  );
}
