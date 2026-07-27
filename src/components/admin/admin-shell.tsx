"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Flower2,
  FolderTree,
  LayoutTemplate,
  Image as ImageIcon,
  Settings,
  Search,
  Users,
  History,
  LogOut,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const nav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Sản phẩm", icon: Flower2 },
  { href: "/admin/categories", label: "Danh mục", icon: FolderTree },
  { href: "/admin/homepage", label: "Homepage Builder", icon: LayoutTemplate },
  { href: "/admin/media", label: "Media Library", icon: ImageIcon },
  { href: "/admin/seo", label: "SEO", icon: Search },
  { href: "/admin/settings", label: "Cài đặt website", icon: Settings },
  { href: "/admin/users", label: "Người dùng", icon: Users },
  { href: "/admin/logs", label: "Nhật ký hoạt động", icon: History },
];

export function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === "/admin/login") return <>{children}</>;

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen bg-paper">
      <aside className="hidden w-60 flex-col border-r hairline bg-cream px-4 py-6 md:flex">
        <Link href="/admin" className="px-2 font-display text-lg tracking-tightest">
          Meehoa CMS
        </Link>
        <nav className="mt-8 flex flex-1 flex-col gap-1">
          {nav.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href as never}
                className={`flex items-center gap-2.5 rounded-md px-3 py-2 text-[13px] transition-colors duration-200 ${
                  active ? "bg-ink text-paper" : "text-ink/70 hover:bg-linen"
                }`}
              >
                <Icon size={16} strokeWidth={1.75} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <button
          onClick={handleLogout}
          className="mt-auto flex items-center gap-2.5 rounded-md px-3 py-2 text-[13px] text-clay hover:bg-linen"
        >
          <LogOut size={16} strokeWidth={1.75} /> Đăng xuất
        </button>
      </aside>

      <div className="flex-1 overflow-x-hidden">{children}</div>
    </div>
  );
}
