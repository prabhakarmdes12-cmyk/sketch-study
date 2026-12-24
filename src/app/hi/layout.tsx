import type { ReactNode } from "react";

/** Names the language of the content for search engines and screen readers, and switches on the Hindi type settings. */
export default function HindiLayout({ children }: { children: ReactNode }) {
  return <div lang="hi">{children}</div>;
}
