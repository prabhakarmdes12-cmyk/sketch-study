import Link from "next/link";
import { languagePaths } from "@/lib/hi";
import type { Lang } from "@/lib/i18n";

/** A button to the same page in the other language, if there is one. `path` is the English address. */
export function OtherLanguage({ path, lang }: { path: string; lang: Lang }) {
  const paths = languagePaths(path);
  if (!paths) return null;
  return lang === "hi" ? (
    <Link href={paths.en} lang="en" hrefLang="en" className="btn-outline">
      Read in English
    </Link>
  ) : (
    <Link href={paths.hi} lang="hi" hrefLang="hi" className="btn-outline" style={{ fontFamily: "var(--font-hindi-label), sans-serif" }}>
      हिन्दी में पढ़िए
    </Link>
  );
}
