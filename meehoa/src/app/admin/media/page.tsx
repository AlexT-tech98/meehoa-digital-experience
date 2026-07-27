import { isSupabaseConfigured } from "@/lib/supabase/client";
import { MediaLibrary } from "@/components/admin/media-library";

export default function MediaLibraryPage() {
  return (
    <div className="p-6 md:p-10">
      <p className="eyebrow">Thư viện</p>
      <h1 className="mt-2 font-display text-3xl tracking-tightest">Media Library</h1>
      <p className="mt-2 max-w-lg text-[14px] text-clay">
        Ảnh lưu tại Supabase Storage (bucket <code className="font-mono">media</code>), dùng chung cho mọi sản phẩm.
        Copy URL rồi dán vào ô &quot;Ảnh cover&quot; khi tạo/sửa sản phẩm.
      </p>

      <div className="mt-8">
        {isSupabaseConfigured ? (
          <MediaLibrary />
        ) : (
          <p className="text-[13px] text-clay">Chưa kết nối Supabase — xem README mục &quot;Setup Supabase&quot;.</p>
        )}
      </div>
    </div>
  );
}
