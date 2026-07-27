"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    setLoading(false);
    if (error) {
      setError("Email hoặc mật khẩu không đúng.");
      return;
    }
    router.push("/admin");
    router.refresh();
  }

  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-paper px-5">
      <form onSubmit={handleSubmit} className="w-full max-w-sm">
        <p className="font-display text-2xl tracking-tightest">Meehoa CMS</p>
        <p className="mt-1 text-[13px] text-clay">Đăng nhập để quản trị website.</p>

        <div className="mt-8 space-y-4">
          <div>
            <label className="text-[12px] uppercase tracking-widest2 text-clay">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-sm border hairline bg-cream px-3.5 py-2.5 text-[14px] outline-none focus-visible:border-ink"
            />
          </div>
          <div>
            <label className="text-[12px] uppercase tracking-widest2 text-clay">Mật khẩu</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full rounded-sm border hairline bg-cream px-3.5 py-2.5 text-[14px] outline-none focus-visible:border-ink"
            />
          </div>
        </div>

        {error && <p className="mt-4 text-[13px] text-red-700">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="mt-8 w-full rounded-full bg-ink py-3 text-[13px] uppercase tracking-widest2 text-paper transition-colors duration-300 hover:bg-moss disabled:opacity-50"
        >
          {loading ? "Đang đăng nhập..." : "Đăng nhập"}
        </button>
      </form>
    </div>
  );
}
