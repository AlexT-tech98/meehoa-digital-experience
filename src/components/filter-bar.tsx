"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback, useTransition } from "react";
import type { Category, ColorTone, Occasion } from "@/lib/types";

const budgets = [
  { label: "Mọi mức giá", value: "" },
  { label: "Dưới 600k", value: "600000" },
  { label: "Dưới 900k", value: "900000" },
  { label: "Dưới 1.5tr", value: "1500000" },
];

const sorts = [
  { label: "Nổi bật", value: "featured" },
  { label: "Mới nhất", value: "newest" },
  { label: "Giá tăng dần", value: "price_asc" },
  { label: "Giá giảm dần", value: "price_desc" },
];

export function FilterBar({
  occasions,
  categories,
  tones,
}: {
  occasions: Occasion[];
  categories: Category[];
  tones: ColorTone[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  const setParam = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) params.set(key, value);
      else params.delete(key);
      startTransition(() => router.push(`${pathname}?${params.toString()}` as never));
    },
    [pathname, router, searchParams]
  );

  const activeOccasion = searchParams.get("occasion") ?? "";

  return (
    <div className="border-b hairline pb-6">
      <div className="scrollbar-none -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
        <Chip active={!activeOccasion} onClick={() => setParam("occasion", "")}>
          Tất cả dịp
        </Chip>
        {occasions.map((o) => (
          <Chip key={o.id} active={activeOccasion === o.slug} onClick={() => setParam("occasion", o.slug)}>
            {o.name}
          </Chip>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Select
          value={searchParams.get("category") ?? ""}
          onChange={(v) => setParam("category", v)}
          options={[{ label: "Mọi loại hoa", value: "" }, ...categories.map((c) => ({ label: c.name, value: c.slug }))]}
        />
        <Select
          value={searchParams.get("tone") ?? ""}
          onChange={(v) => setParam("tone", v)}
          options={[{ label: "Mọi tông màu", value: "" }, ...tones.map((t) => ({ label: t.name, value: t.slug }))]}
        />
        <Select value={searchParams.get("budgetMax") ?? ""} onChange={(v) => setParam("budgetMax", v)} options={budgets} />
        <div className="ml-auto">
          <Select value={searchParams.get("sort") ?? "featured"} onChange={(v) => setParam("sort", v)} options={sorts} />
        </div>
      </div>
    </div>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`whitespace-nowrap rounded-full border px-4 py-2 text-[13px] transition-colors duration-300 ${
        active ? "border-ink bg-ink text-paper" : "border-mist text-clay hover:border-ink hover:text-ink"
      }`}
    >
      {children}
    </button>
  );
}

function Select({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { label: string; value: string }[];
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-full border hairline bg-cream px-4 py-2 text-[13px] text-ink outline-none transition-colors duration-300 hover:border-ink"
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
