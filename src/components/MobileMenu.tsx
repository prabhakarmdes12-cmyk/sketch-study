"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Menu, Plus } from "lucide-react";

/** Compact nav. Re-mounts on route change, and closes on Escape or a tap elsewhere. */
export default function MobileMenu({ items }: { items: { href: string; label: string }[] }) {
  const pathname = usePathname();
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (e: PointerEvent | KeyboardEvent) => {
      const d = ref.current;
      if (!d?.open) return;
      if (e instanceof KeyboardEvent) {
        if (e.key !== "Escape") return;
        d.querySelector("summary")?.focus();
      } else if (d.contains(e.target as Node)) return;
      d.open = false;
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);
  return (
    <details key={pathname} ref={ref} className="relative xl:hidden">
      <summary className="btn-outline list-none [&::-webkit-details-marker]:hidden">
        <Menu className="h-5 w-5" /> Menu
      </summary>
      <nav aria-label="Main" className="card absolute end-0 z-50 mt-2 flex w-60 flex-col p-2 shadow-[0_8px_30px_rgba(0,0,0,0.25)]">
        {items.map((n) => {
          const here = pathname.startsWith(n.href);
          return (
            <Link
              key={n.href}
              href={n.href}
              aria-current={here ? "page" : undefined}
              className={`flex min-h-11 items-center rounded-lg px-3 text-sm hover:bg-fg/5 ${here ? "bg-brand/10 font-semibold text-brand-ink" : "text-muted"}`}
            >
              {n.label}
            </Link>
          );
        })}
        <Link href="/upload" className="btn-primary mt-2">
          <Plus className="h-4 w-4" /> Add reference
        </Link>
      </nav>
    </details>
  );
}
