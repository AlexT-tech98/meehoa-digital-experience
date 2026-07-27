-- Seed taxonomy + a handful of demo products so the site is populated
-- immediately after `supabase db push`. Replace/expand via the CMS once v0.2 ships.

insert into categories (name, slug, sort_order) values
  ('Bó hoa cầm tay', 'bo-hoa-cam-tay', 1),
  ('Hộp hoa', 'hop-hoa', 2),
  ('Giỏ hoa', 'gio-hoa', 3),
  ('Kệ hoa khai trương', 'ke-hoa-khai-truong', 4),
  ('Hoa cưới', 'hoa-cuoi', 5)
on conflict (slug) do nothing;

insert into occasions (name, slug) values
  ('Sinh nhật', 'sinh-nhat'),
  ('Khai trương', 'khai-truong'),
  ('Kỷ niệm', 'ky-niem'),
  ('Tốt nghiệp', 'tot-nghiep'),
  ('Cầu hôn', 'cau-hon'),
  ('Valentine', 'valentine'),
  ('20/10', '20-10'),
  ('8/3', '8-3')
on conflict (slug) do nothing;

insert into color_tones (name, slug, hex) values
  ('Trắng kem', 'trang-kem', '#F1EBE0'),
  ('Hồng phấn', 'hong-phan', '#E8D4CE'),
  ('Đỏ burgundy', 'do-burgundy', '#6B2B33'),
  ('Vàng đất', 'vang-dat', '#C9A25C'),
  ('Xanh sage', 'xanh-sage', '#5F6A4C')
on conflict (slug) do nothing;

insert into homepage_sections (type, config, sort_order) values
  ('hero', '{}', 1),
  ('occasion_rail', '{}', 2),
  ('featured_products', '{"limit": 4}', 3),
  ('brand_statement', '{}', 4)
on conflict do nothing;
