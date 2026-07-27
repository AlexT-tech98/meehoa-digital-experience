"use client";

import { useCallback, useEffect, useState } from "react";
import { Upload, Copy, Trash2, Check } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface MediaFile {
  name: string;
  url: string;
  size: number;
  createdAt: string;
}

const BUCKET = "media";

export function MediaLibrary() {
  const [files, setFiles] = useState<MediaFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [copiedName, setCopiedName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClient();

  const refresh = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase.storage.from(BUCKET).list("", {
      sortBy: { column: "created_at", order: "desc" },
    });
    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }
    const mapped = (data ?? [])
      .filter((f) => f.name !== ".emptyFolderPlaceholder")
      .map((f) => ({
        name: f.name,
        url: supabase.storage.from(BUCKET).getPublicUrl(f.name).data.publicUrl,
        size: f.metadata?.size ?? 0,
        createdAt: f.created_at ?? "",
      }));
    setFiles(mapped);
    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  async function handleUpload(fileList: FileList | null) {
    if (!fileList?.length) return;
    setUploading(true);
    setError(null);

    for (const file of Array.from(fileList)) {
      const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.\-_]/g, "-")}`;
      const { error } = await supabase.storage.from(BUCKET).upload(safeName, file, { upsert: false });
      if (error) setError(error.message);
    }

    setUploading(false);
    refresh();
  }

  async function handleDelete(name: string) {
    await supabase.storage.from(BUCKET).remove([name]);
    refresh();
  }

  function handleCopy(url: string, name: string) {
    navigator.clipboard.writeText(url);
    setCopiedName(name);
    setTimeout(() => setCopiedName(null), 1500);
  }

  return (
    <div>
      <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-sm border border-dashed hairline bg-cream px-6 py-10 text-center transition-colors duration-300 hover:border-ink">
        <Upload size={20} strokeWidth={1.5} className="text-moss" />
        <span className="text-[13px] text-clay">
          {uploading ? "Đang tải lên..." : "Kéo thả ảnh vào đây, hoặc bấm để chọn file"}
        </span>
        <input
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          disabled={uploading}
          onChange={(e) => handleUpload(e.target.files)}
        />
      </label>

      {error && <p className="mt-3 text-[13px] text-red-700">{error}</p>}

      {loading ? (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="aspect-square animate-pulse rounded-sm bg-mist" />
          ))}
        </div>
      ) : files.length === 0 ? (
        <p className="mt-6 text-[13px] text-clay">Chưa có ảnh nào. Upload để bắt đầu.</p>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
          {files.map((file) => (
            <div key={file.name} className="group relative aspect-square overflow-hidden rounded-sm border hairline bg-cream">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={file.url} alt={file.name} className="h-full w-full object-cover" />
              <div className="absolute inset-0 flex items-center justify-center gap-2 bg-ink/0 opacity-0 transition-all duration-200 group-hover:bg-ink/40 group-hover:opacity-100">
                <button
                  onClick={() => handleCopy(file.url, file.name)}
                  className="rounded-full bg-paper p-2 text-ink"
                  aria-label="Copy URL"
                >
                  {copiedName === file.name ? <Check size={14} /> : <Copy size={14} />}
                </button>
                <button
                  onClick={() => handleDelete(file.name)}
                  className="rounded-full bg-paper p-2 text-red-700"
                  aria-label="Xoá"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
