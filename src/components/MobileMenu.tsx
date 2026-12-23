"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

/** Mobile nav. Re-mounts on route change so the menu closes after navigating. */
export default function MobileMenu({ items }: { items: { href: string; label: string }[] }) {
  const pathname = usePathname();
  return (
    <details key={pathname} className="relative lg:hidden">
      <summary className="btn-outline cursor-pointer list-none [&::-webkit-details-marker]:hidden">
        <Menu className="h-4 w-4" /> Menu
      </summary>
      <div className="card absolute right-0 z-50 mt-2 flex w-56 flex-col p-2">
        {items.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            className={`rounded-lg px-3 py-2 text-sm hover:bg-ink/5 ${pathname.startsWith(n.href) ? "font-semibold text-ink" : "text-graphite"}`}
          >
            {n.label}
          </Link>
        ))}
        <Link href="/upload" className="rounded-lg px-3 py-2 text-sm font-semibold text-sienna hover:bg-ink/5">
          + Add reference
        </Link>
      </div>
    </details>
  );
}
