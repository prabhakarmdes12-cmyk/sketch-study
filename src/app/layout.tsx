import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import localFont from "next/font/local";
import { Plus } from "lucide-react";
import { NavLinks, SettingsButtons } from "@/components/HeaderControls";
import { LogoMark } from "@/components/Logo";
import MobileMenu from "@/components/MobileMenu";
import "./globals.css";

// Self-hosted, so a build never depends on Google Fonts. Licences are in ./fonts/LICENSES.txt.
const outfit = localFont({ src: "./fonts/outfit-latin-wght-normal.woff2", weight: "100 900", variable: "--font-outfit", display: "swap" });
const inter = localFont({ src: "./fonts/inter-latin-wght-normal.woff2", weight: "100 900", variable: "--font-inter", display: "swap" });
const jetbrains = localFont({ src: "./fonts/jetbrains-mono-latin-wght-normal.woff2", weight: "100 800", variable: "--font-jetbrains", display: "swap", preload: false });

/** Applies a saved theme before the first paint. Without one, CSS follows the device. */
const THEME_SCRIPT = `try{var t=localStorage.getItem("gw-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`;

export const metadata: Metadata = {
  title: {
    default: "Graphite & Wash: Portrait & Figure Study Atelier",
    template: "%s · Graphite & Wash",
  },
  description:
    "Curated face and figure references with value tools, Loomis guides, watercolor mixing suggestions, timed sessions and a study journal for pencil and watercolor artists.",
  // The picture is app/opengraph-image.jpg. Each page's own title and description fill in the rest.
  openGraph: { type: "website", siteName: "Graphite & Wash" },
  twitter: { card: "summary_large_image" },
};

const NAV = [
  { href: "/library", label: "Library" },
  { href: "/archive", label: "Museum" },
  { href: "/sources", label: "Find images" },
  { href: "/candidates", label: "Candidates" },
  { href: "/practice", label: "Practice" },
  { href: "/learn", label: "Learn" },
  { href: "/masters", label: "Masters" },
  { href: "/journal", label: "Journal" },
];

function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2">
      <LogoMark className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" />
      <span className="font-display text-lg font-bold tracking-tight whitespace-nowrap sm:text-xl">
        Graphite <span className="text-brand-ink">&amp;</span> Wash
      </span>
    </Link>
  );
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <a href="#main" className="btn-primary fixed start-4 top-3 z-[60] -translate-y-20 focus:translate-y-0">
          Skip to content
        </a>
        <header className="sticky top-0 z-40 border-b border-fg/10 bg-canvas/85 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-shell items-center justify-between px-4 sm:px-6">
            <Logo />
            <div className="flex items-center gap-1">
              <nav aria-label="Main" className="hidden items-center xl:flex">
                <NavLinks items={NAV} />
              </nav>
              <SettingsButtons />
              <Link href="/upload" className="btn-primary ms-2 hidden px-4 xl:inline-flex">
                <Plus className="h-4 w-4" /> Add reference
              </Link>
              <MobileMenu items={NAV} />
            </div>
          </div>
        </header>
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <footer className="mt-24 border-t border-fg/10 bg-surface">
          <div className="mx-auto grid max-w-shell gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
            <div>
              <Logo />
              <p className="mt-3 max-w-xs text-sm text-muted">
                Study faces and figures in pencil and watercolor. Look longer, measure better and paint fresher.
              </p>
            </div>
            <div className="text-sm text-muted">
              <p className="label">Study</p>
              <ul className="space-y-1.5">
                <li><Link className="hover:text-brand-ink" href="/library?category=face">Face references</Link></li>
                <li><Link className="hover:text-brand-ink" href="/library?category=figure">Figure references</Link></li>
                <li><Link className="hover:text-brand-ink" href="/sources">Find &amp; create images</Link></li>
                <li><Link className="hover:text-brand-ink" href="/candidates">Candidate discovery</Link></li>
                <li><Link className="hover:text-brand-ink" href="/practice">Timed practice</Link></li>
                <li><Link className="hover:text-brand-ink" href="/learn">Study guides</Link></li>
              </ul>
            </div>
            <div className="text-sm text-muted">
              <p className="label">Credits</p>
              <p>
                Stock photographs via Pexels (each reference links to its original page). Study models marked “AI-generated” were created for this atelier. Proportion canon after Andrew Loomis.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
