import Link from "next/link";
import { Plus } from "lucide-react";
import { getAllProductsForAdmin } from "@/lib/products";
import { formatVND } from "@/lib/format";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { DeleteProductButton } from "./delete-button";

export default async function ProductsAdminPage() {
  if (!isSupabaseConfigured) {
    return (
      <div className="p-6 md:p-10">
        <p className="eyebrow">Quản lý</p>
        <h1 className="mt-2 font-display text-3xl tracking-tightest">Sản phẩm</h1>
        <div className="mt-8 max-w-lg rounded-sm border hairline bg-cream p-6">
          <p className="text-[14px] leading-relaxed text-clay">
            Chưa kết nối Supabase — quản lý sản phẩm cần cấu hình `.env.local` trước.
            Xem hướng dẫn trong README (mục &quot;Setup Supabase&quot;).
          </p>
        </div>
      </div>
    );
  }

  const products = await getAllProductsForAdmin();

  return (
    <div className="p-6 md:p-10">
      <div className="flex items-center justify-between">
        <div>
          <p className="eyebrow">Quản lý</p>
          <h1 className="mt-2 font-display text-3xl tracking-tightest">Sản phẩm</h1>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13px] uppercase tracking-widest2 text-paper transition-colors duration-300 hover:bg-moss"
        >
          <Plus size={15} /> Thêm sản phẩm
        </Link>
      </div>

      <div className="mt-8 overflow-hidden rounded-sm border hairline">
        <table className="w-full text-left text-[13px]">
          <thead className="border-b hairline bg-cream text-clay">
            <tr>
              <th className="px-4 py-3 font-normal">Sản phẩm</th>
              <th className="px-4 py-3 font-normal">Giá</th>
              <th className="px-4 py-3 font-normal">Trạng thái</th>
              <th className="px-4 py-3 font-normal">Nổi bật</th>
              <th className="px-4 py-3 font-normal text-right">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b hairline last:border-0 hover:bg-linen/40">
                <td className="px-4 py-3">
                  <p className="font-medium">{p.name}</p>
                  <p className="text-clay">/{p.slug}</p>
                </td>
                <td className="px-4 py-3 font-mono">{formatVND(p.price)}</td>
                <td className="px-4 py-3">
                  <StatusBadge status={p.status} />
                </td>
                <td className="px-4 py-3">{p.featured ? "Có" : "—"}</td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-3">
                    <Link href={`/admin/products/${p.id}/edit`} className="text-ink hover:text-moss">
                      Sửa
                    </Link>
                    <DeleteProductButton id={p.id} name={p.name} />
                  </div>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-10 text-center text-clay">
                  Chưa có sản phẩm nào. Bấm &quot;Thêm sản phẩm&quot; để bắt đầu.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    published: "bg-moss/15 text-moss",
    draft: "bg-mist text-clay",
    archived: "bg-red-100 text-red-700",
  };
  const labels: Record<string, string> = { published: "Đã đăng", draft: "Nháp", archived: "Lưu trữ" };
  return (
    <span className={`rounded-full px-2.5 py-1 text-[11px] uppercase tracking-widest2 ${styles[status] ?? ""}`}>
      {labels[status] ?? status}
    </span>
  );
}
