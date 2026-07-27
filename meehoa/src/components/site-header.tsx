"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { ContactButtons } from "./contact-buttons";

const nav = [
  { href: "/catalog", label: "Catalogue" },
  { href: "/about", label: "Về Meehoa" },
  { href: "/contact", label: "Liên hệ" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b hairline bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-content items-center justify-between px-5 md:h-20 md:px-10">
        <Link
          href="/"
          className="font-display text-xl tracking-tightest md:text-2xl"
          onClick={() => setOpen(false)}
        >
          Meehoa
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href as never}
              className="text-[13px] uppercase tracking-widest2 text-ink/70 transition-colors duration-300 hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <ContactButtons variant="compact" />
        </div>

        <button
          aria-label={open ? "Đóng menu" : "Mở menu"}
          className="md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t hairline px-5 pb-8 pt-4 md:hidden">
          <nav className="flex flex-col gap-5">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href as never}
                className="font-display text-2xl"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-6">
            <ContactButtons variant="full" />
          </div>
        </div>
      )}
    </header>
  );
}
