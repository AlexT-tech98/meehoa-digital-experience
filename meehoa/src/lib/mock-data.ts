import type { Category, ColorTone, Occasion, Product } from "./types";

export const categories: Category[] = [
  { id: "c1", name: "Bó hoa cầm tay", slug: "bo-hoa-cam-tay", sort_order: 1 },
  { id: "c2", name: "Hộp hoa", slug: "hop-hoa", sort_order: 2 },
  { id: "c3", name: "Giỏ hoa", slug: "gio-hoa", sort_order: 3 },
  { id: "c4", name: "Kệ hoa khai trương", slug: "ke-hoa-khai-truong", sort_order: 4 },
  { id: "c5", name: "Hoa cưới", slug: "hoa-cuoi", sort_order: 5 },
];

export const occasions: Occasion[] = [
  { id: "o1", name: "Sinh nhật", slug: "sinh-nhat" },
  { id: "o2", name: "Khai trương", slug: "khai-truong" },
  { id: "o3", name: "Kỷ niệm", slug: "ky-niem" },
  { id: "o4", name: "Tốt nghiệp", slug: "tot-nghiep" },
  { id: "o5", name: "Cầu hôn", slug: "cau-hon" },
  { id: "o6", name: "Valentine", slug: "valentine" },
  { id: "o7", name: "20/10", slug: "20-10" },
  { id: "o8", name: "8/3", slug: "8-3" },
];

export const tones: ColorTone[] = [
  { id: "t1", name: "Trắng kem", slug: "trang-kem", hex: "#F1EBE0" },
  { id: "t2", name: "Hồng phấn", slug: "hong-phan", hex: "#E8D4CE" },
  { id: "t3", name: "Đỏ burgundy", slug: "do-burgundy", hex: "#6B2B33" },
  { id: "t4", name: "Vàng đất", slug: "vang-dat", hex: "#C9A25C" },
  { id: "t5", name: "Xanh sage", slug: "xanh-sage", hex: "#5F6A4C" },
];

export const products: Product[] = Array.from({ length: 12 }).map((_, i) => {
  const n = i + 1;
  return {
    id: `p${n}`,
    name: [
      "Ánh Bình Minh",
      "Mộc Lan",
      "Nhã Ca",
      "Sương Sớm",
      "Dịu Dàng",
      "Hoàng Hôn Paris",
      "Thanh Xuân",
      "Cầu Vồng Sau Mưa",
      "Lụa Là",
      "Đơn Sắc",
      "Vũ Điệu Hoa",
      "Miền Ký Ức",
    ][i],
    slug: `bo-hoa-${n}`,
    price: [590000, 720000, 850000, 690000, 1250000, 990000, 550000, 1450000, 820000, 640000, 1100000, 780000][i],
    cover_image: `/images/products/product-${String(n).padStart(2, "0")}.svg`,
    gallery: [],
    description:
      "Một tác phẩm hoa được tuyển chọn kỹ lưỡng, kết hợp giữa hoa nhập khẩu và hoa nội địa theo mùa, tôn lên vẻ đẹp tinh tế và nhẹ nhàng.",
    status: "published",
    sort_order: n,
    featured: n % 4 === 0,
    created_at: new Date(Date.now() - n * 86400000).toISOString(),
    categories: [categories[n % categories.length]],
    occasions: [occasions[n % occasions.length], occasions[(n + 2) % occasions.length]],
    tones: [tones[n % tones.length]],
    flower_types: ["Hồng", "Baby", "Cẩm chướng"].slice(0, (n % 3) + 1),
    seo_title: null,
    seo_description: null,
  } satisfies Product;
});
