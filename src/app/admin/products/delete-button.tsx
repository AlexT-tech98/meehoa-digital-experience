"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { deleteProduct } from "./actions";

export function DeleteProductButton({ id, name }: { id: string; name: string }) {
  const [pending, startTransition] = useTransition();
  const [confirming, setConfirming] = useState(false);
  const router = useRouter();

  if (confirming) {
    return (
      <span className="flex items-center gap-2">
        <span className="text-clay">Xoá &quot;{name}&quot;?</span>
        <button
          disabled={pending}
          onClick={() =>
            startTransition(async () => {
              await deleteProduct(id);
              router.refresh();
            })
          }
          className="text-red-700 hover:underline"
        >
          {pending ? "Đang xoá..." : "Xác nhận"}
        </button>
        <button onClick={() => setConfirming(false)} className="text-clay hover:underline">
          Huỷ
        </button>
      </span>
    );
  }

  return (
    <button onClick={() => setConfirming(true)} className="text-clay hover:text-red-700" aria-label={`Xoá ${name}`}>
      <Trash2 size={15} />
    </button>
  );
}
