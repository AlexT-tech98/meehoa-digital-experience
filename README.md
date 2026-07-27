# Meehoa Digital Experience — v0.3

Website catalogue + CMS quản trị cho tiệm hoa Meehoa. Không phải ecommerce —
khách xem mẫu trên website rồi đặt hoa qua Zalo / Messenger / Hotline.

## Trạng thái v0.3

**Website công khai (v0.1):**
- Home, Catalog (filter theo dịp/loại/tông màu/ngân sách + sort), Product Detail, About, Contact, 404
- SEO: sitemap.xml, robots.txt, metadata động theo sản phẩm
- Loading skeleton, empty state, responsive, animation cơ bản
- Data layer (`src/lib/products.ts`) đọc từ Supabase nếu đã cấu hình `.env`,
  **tự động fallback về dữ liệu mẫu** (`src/lib/mock-data.ts`) nếu chưa —
  nghĩa là `npm run dev` chạy ngay không cần setup Supabase trước.
- Toàn bộ schema Supabase (`supabase/migrations/`): products, categories,
  occasions, color_tones, quan hệ nhiều-nhiều, view `catalog_products` đã
  join sẵn, RLS policies, Storage bucket cho Media Library, bảng cho Homepage
  Builder / Activity Logs / Import Center (kiến trúc sẵn, chưa có UI).


**Nâng cấp giao diện demo trong v0.3:**
- Thay khung ảnh trống ở Hero bằng artwork hoa local, website mở lên có hình ngay cả khi chưa kết nối Supabase.
- Bổ sung 12 artwork sản phẩm mẫu để Catalogue và trang chi tiết không còn các ô màu trống.
- Thêm khối hướng dẫn đặt hoa 3 bước ngay trên trang chủ.
- Giữ nguyên kiến trúc Supabase/Admin của v0.2; khi upload ảnh thật, ảnh thật sẽ thay artwork mẫu.

**CMS — mới trong v0.2:**
- **Sản phẩm**: danh sách (bảng, badge trạng thái), tạo/sửa (React Hook Form +
  Zod), gán nhiều danh mục/dịp/tông màu, xoá có xác nhận. Server actions
  (`src/app/admin/products/actions.ts`) chạy qua session admin, tự ghi
  `activity_logs` cho mỗi create/update/delete.
- **Danh mục**: quản lý categories, occasions, color_tones trên cùng một
  trang — thêm/xoá trực tiếp, xoá tự gỡ khỏi mọi sản phẩm đang gán.
- **Media Library**: upload nhiều ảnh vào Supabase Storage, xem lưới, copy
  URL, xoá — dán URL vào ô "Ảnh cover" khi tạo sản phẩm.
- Dashboard, đăng nhập (v0.1) giữ nguyên.
- Homepage Builder, SEO, Site Settings, Users, Activity Logs UI vẫn ở dạng
  stub — bảng dữ liệu đã có, giao diện triển khai ở các bước sau.

**Lộ trình tiếp theo** (xem thêm trong `/admin` → Dashboard):
- v0.3 — Homepage Builder kéo-thả, Site Settings trong CMS (thay vì .env)
- v0.4 — Users & phân quyền, Activity Logs UI, SEO per-page trong CMS
- v0.5 — Import Center (Instagram / Drive / CSV / Excel)
- v1.0 — QA, seed dữ liệu thật, go-live

## Chạy local

```bash
npm install
cp .env.example .env.local   # điền Supabase nếu đã có, hoặc để trống để chạy với mock data
npm run dev
```

Mở http://localhost:3000. Nếu `.env.local` chưa có Supabase, site vẫn chạy
đầy đủ với 12 sản phẩm mẫu.

## Setup Supabase

1. Tạo project tại [supabase.com](https://supabase.com).
2. Vào **SQL Editor**, chạy lần lượt theo thứ tự:
   - `supabase/migrations/0001_init.sql`
   - `supabase/migrations/0002_storage.sql`
   - `supabase/migrations/0003_seed.sql`
3. Vào **Project Settings → API**, copy `Project URL`, `anon public key`,
   `service_role key` vào `.env.local`.
4. Tạo tài khoản admin đầu tiên: **Authentication → Users → Add user**, sau đó
   chạy trong SQL Editor:
   ```sql
   insert into admin_users (id, role, full_name)
   values ('<user-id-vừa-tạo>', 'owner', 'Tên của bạn');
   ```
5. Đăng nhập tại `/admin/login`.

## Deploy lên Vercel

1. Push repo này lên GitHub.
2. Vào [vercel.com](https://vercel.com) → **New Project** → import repo.
3. Thêm các biến môi trường trong `.env.example` vào **Environment Variables**.
4. Deploy. Vercel tự nhận Next.js, không cần cấu hình thêm.
5. Trỏ domain `meehoa.vn` (hoặc domain thật) vào Vercel, cập nhật lại
   `NEXT_PUBLIC_SITE_URL`.

## Kiến trúc

```
src/
  app/                  Next.js App Router
    (site pages)        page.tsx, catalog/, product/[slug]/, about/, contact/
    admin/               CMS — layout có auth guard qua middleware
    sitemap.ts, robots.ts
  components/            UI components dùng chung
    admin/                Sidebar CMS, stub module
  lib/
    supabase/            client.ts (browser), server.ts (RSC + service role)
    products.ts          Data access layer — Supabase trước, mock fallback
    mock-data.ts         Dữ liệu mẫu cho dev/demo
    types.ts             Domain types (Product, Category, Occasion, ...)
    site-config.ts       Zalo/Messenger/hotline — đọc từ env
  middleware.ts          Bảo vệ route /admin, refresh session Supabase
supabase/
  migrations/            Schema, RLS, storage, seed — chạy theo thứ tự số
```

**Nguyên tắc kỹ thuật đã chọn:**
- View `catalog_products` join sẵn categories/occasions/tones dưới dạng JSON —
  tránh N+1 query khi render lưới sản phẩm.
- RLS bật trên mọi bảng: khách vãng lai chỉ đọc được sản phẩm `published`;
  admin (có record trong `admin_users`) đọc/ghi toàn bộ.
- Ảnh sản phẩm dùng Supabase Storage, `next/image` đã cấu hình remote pattern
  cho domain `*.supabase.co` — khi Media Library (v0.2) upload ảnh thật, chỉ
  cần gán URL vào `cover_image` / `gallery`, không cần đổi code.
- Toàn bộ trang public là Server Component (SSR/SSG), filter bar là Client
  Component nhỏ đồng bộ qua URL search params — giữ trang catalogue nhanh và
  có thể chia sẻ link kèm filter.

## Design system

Xem token trong `tailwind.config.ts` và `src/app/globals.css`:
- Màu: `paper` (nền chính), `linen` (nền xen kẽ), `ink` (chữ), `moss` (accent —
  xanh sage, không dùng hồng/đỏ cliché hoa), `clay` (chữ phụ), `mist` (viền).
- Chữ: `Fraunces` (display, editorial) + `Manrope` (body) + `IBM Plex Mono`
  (giá tiền, nhãn kỹ thuật) — cảm giác Notion/Linear pha nét thời trang.
