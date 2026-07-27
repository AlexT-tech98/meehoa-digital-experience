"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { createTaxonomyItem, deleteTaxonomyItem } from "./actions";

type Item = { id: string; name: string; slug: string; hex?: string };

export function TaxonomyPanel({
  title,
  table,
  items,
  withHex = false,
}: {
  title: string;
  table: "categories" | "occasions" | "color_tones";
  items: Item[];
  withHex?: boolean;
}) {
  const [name, setName] = useState("");
  const [hex, setHex] = useState("#5F6A4C");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const router = useRouter();

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    setError(null);
    startTransition(async () => {
      const result = await createTaxonomyItem(table, name.trim(), withHex ? { hex } : {});
      if (result?.error) setError(result.error);
      else {
        setName("");
        router.refresh();
      }
    });
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      await deleteTaxonomyItem(table, id);
      router.refresh();
    });
  }

  return (
    <div className="rounded-sm border hairline bg-cream p-5">
      <p className="font-display text-lg">{title}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item.id}
            className="flex items-center gap-2 rounded-full border hairline bg-paper px-3 py-1.5 text-[13px]"
          >
            {withHex && item.hex && (
              <span className="h-3 w-3 rounded-full border hairline" style={{ backgroundColor: item.hex }} />
            )}
            {item.name}
            <button onClick={() => handleDelete(item.id)} disabled={pending} aria-label={`Xoá ${item.name}`}>
              <X size={12} className="text-clay hover:text-red-700" />
            </button>
          </span>
        ))}
        {items.length === 0 && <span className="text-[13px] text-clay">Chưa có mục nào.</span>}
      </div>

      <form onSubmit={handleAdd} className="mt-4 flex gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Tên mới..."
          className="flex-1 rounded-sm border hairline bg-paper px-3 py-2 text-[13px] outline-none focus-visible:border-ink"
        />
        {withHex && (
          <input
            type="color"
            value={hex}
            onChange={(e) => setHex(e.target.value)}
            className="h-[38px] w-12 rounded-sm border hairline"
          />
        )}
        <button
          type="submit"
          disabled={pending}
          className="rounded-sm bg-ink px-4 py-2 text-[13px] text-paper transition-colors duration-300 hover:bg-moss disabled:opacity-50"
        >
          Thêm
        </button>
      </form>
      {error && <p className="mt-2 text-[12px] text-red-700">{error}</p>}
    </div>
  );
}
