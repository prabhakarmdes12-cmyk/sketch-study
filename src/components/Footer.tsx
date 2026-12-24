"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { HINDI_HOME, pathLang, WORDS } from "@/lib/i18n";

export function Footer({ logo }: { logo: ReactNode }) {
  const lang = pathLang(usePathname());
  const t = WORDS[lang].footer;
  const links: [string, string][] = [
    ["/library?category=face", t.faces],
    ["/library?category=figure", t.figures],
    ["/sources", t.find],
    ["/candidates", t.candidates],
    ["/practice", t.practice],
    ["/camera", t.camera],
    ["/learn", t.guides],
    [lang === "hi" ? HINDI_HOME : "/learn/earn-from-art", t.earn],
  ];
  return (
    <footer lang={lang} className="mt-24 border-t border-fg/10 bg-surface">
      <div className="mx-auto grid max-w-shell gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          {logo}
          <p className="mt-3 max-w-xs text-sm text-muted">{t.about}</p>
        </div>
        <div className="text-sm text-muted">
          <p className="label">{t.study}</p>
          <ul className="space-y-1.5">
            {links.map(([href, label]) => (
              <li key={href}>
                <Link className="hover:text-brand-ink" href={href}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="text-sm text-muted">
          <p className="label">{t.credits}</p>
          <p>{t.creditsText}</p>
        </div>
      </div>
    </footer>
  );
}
