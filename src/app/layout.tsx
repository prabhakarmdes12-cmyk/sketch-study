import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Fraunces, Inter } from "next/font/google";
import { Plus } from "lucide-react";
import MobileMenu from "@/components/MobileMenu";
import "./globals.css";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "Graphite & Wash: Portrait & Figure Study Atelier",
    template: "%s · Graphite & Wash",
  },
  description:
    "Curated face and figure references with value tools, Loomis guides, watercolor mixing suggestions, timed sessions and a study journal for pencil and watercolor artists.",
};

const NAV = [
  { href: "/library", label: "Library" },
  { href: "/sources", label: "Find images" },
  { href: "/candidates", label: "Candidates" },
  { href: "/practice", label: "Timed practice" },
  { href: "/learn", label: "Learn" },
  { href: "/masters", label: "Masters" },
  { href: "/journal", label: "Journal" },
];

function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2.5">
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden>
        <circle cx="22" cy="21" r="14" fill="#a0522d" opacity="0.18" />
        <circle cx="17" cy="18" r="11" fill="#34488f" opacity="0.14" />
        <path d="M9 31 L27 9 L31 12.5 L13 34 L8 35 Z" fill="#23201c" />
        <path d="M27 9 L31 12.5 L33 10 L29.5 6.8 Z" fill="#c6707c" />
        <path d="M8 35 L9 31 L13 34 Z" fill="#f7f2e8" />
      </svg>
      <span className="font-display text-xl font-semibold tracking-tight">
        Graphite <span className="text-sienna italic">&amp;</span> Wash
      </span>
    </Link>
  );
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/85 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
            <Logo />
            <nav className="hidden items-center gap-1 lg:flex">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} className="btn-ghost">
                  {n.label}
                </Link>
              ))}
              <Link href="/upload" className="btn-primary ml-2">
                <Plus className="h-4 w-4" /> Add reference
              </Link>
            </nav>
            <MobileMenu items={NAV} />
          </div>
        </header>
        <main>{children}</main>
        <footer className="mt-24 border-t border-ink/10 bg-paper-2/60">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
            <div>
              <Logo />
              <p className="mt-3 max-w-xs text-sm text-graphite">
                A quiet atelier for studying faces and figures in pencil and watercolor. Look longer, measure better and paint fresher.
              </p>
            </div>
            <div className="text-sm text-graphite">
              <p className="label">Study</p>
              <ul className="space-y-1.5">
                <li><Link className="hover:text-sienna" href="/library?category=face">Face references</Link></li>
                <li><Link className="hover:text-sienna" href="/library?category=figure">Figure references</Link></li>
                <li><Link className="hover:text-sienna" href="/sources">Find &amp; create images</Link></li>
                <li><Link className="hover:text-sienna" href="/candidates">Candidate discovery</Link></li>
                <li><Link className="hover:text-sienna" href="/practice">Timed practice</Link></li>
                <li><Link className="hover:text-sienna" href="/learn">Study guides</Link></li>
              </ul>
            </div>
            <div className="text-sm text-graphite">
              <p className="label">Credits</p>
              <p>
                Stock photographs via Pexels (photographers credited on each reference). Study models marked “AI-generated” were created for this atelier. Proportion canon after Andrew Loomis.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
