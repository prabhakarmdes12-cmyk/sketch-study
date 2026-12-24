"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { HINDI_HOME, pathLang, plainPath } from "@/lib/i18n";

/** The same page in the other language, or the start of the Hindi part when a page isn't translated yet. */
function otherLanguage(pathname: string, hindi: string[]) {
  if (pathLang(pathname) === "hi") return { href: plainPath(pathname), lang: "en", label: "English", title: "Read this page in English" };
  if (hindi.includes(pathname)) return { href: `/hi${pathname}`, lang: "hi", label: "हिन्दी", title: "यह पेज हिन्दी में पढ़िए" };
  return { href: HINDI_HOME, lang: "hi", label: "हिन्दी", title: "हिन्दी गाइड पढ़िए" };
}

/** `hindi` lists the addresses that have a Hindi version. The label has a tiny font of its own, so English pages don't download the whole Hindi one. */
export function LanguageLink({ hindi, className }: { hindi: string[]; className: string }) {
  const pathname = usePathname();
  const to = otherLanguage(pathname, hindi);
  // The server names the language around the content. This names it for the whole page after moving between languages.
  useEffect(() => {
    document.documentElement.lang = pathLang(pathname);
  }, [pathname]);
  return (
    <Link href={to.href} lang={to.lang} hrefLang={to.lang} title={to.title} className={className} style={to.lang === "hi" ? { fontFamily: "var(--font-hindi-label), sans-serif" } : undefined}>
      {to.label}
    </Link>
  );
}
