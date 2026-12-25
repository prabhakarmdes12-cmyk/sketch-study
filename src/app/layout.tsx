import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import localFont from "next/font/local";
import { Footer } from "@/components/Footer";
import { HeaderControls, SkipLink } from "@/components/HeaderControls";
import { LogoMark } from "@/components/Logo";
import { HINDI_PATHS } from "@/lib/hi";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/seo";
import "./globals.css";

// Self-hosted, so a build never depends on Google Fonts. Licences are in ./fonts/LICENSES.txt.
const outfit = localFont({ src: "./fonts/outfit-latin-wght-normal.woff2", weight: "100 900", variable: "--font-outfit", display: "swap" });
const inter = localFont({ src: "./fonts/inter-latin-wght-normal.woff2", weight: "100 900", variable: "--font-inter", display: "swap" });
const jetbrains = localFont({ src: "./fonts/jetbrains-mono-latin-wght-normal.woff2", weight: "100 800", variable: "--font-jetbrains", display: "swap", preload: false });

// Only the Hindi letters, and only fetched by a page that has some. The rupee sign stays with the device's font.
const devanagari = localFont({
  src: "./fonts/noto-sans-devanagari-devanagari-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-devanagari",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+0900-097F, U+1CD0-1CF9, U+200C-200D, U+25CC, U+A8E0-A8FF" }],
});
// Only the letters of "हिन्दी में पढ़िए", so the language links on English pages don't fetch the whole font.
const hindiLabel = localFont({ src: "./fonts/noto-sans-devanagari-label.woff2", weight: "100 900", variable: "--font-hindi-label", display: "swap", preload: false, adjustFontFallback: false });

/** Applies a saved theme before the first paint, and names the language. Without a saved theme, CSS follows the device. */
const THEME_SCRIPT = `try{var t=localStorage.getItem("gw-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}if(/^\\/hi(\\/|$)/.test(location.pathname))document.documentElement.lang="hi"`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: { default: `Face & Figure Drawing References · ${SITE_NAME}`, template: `%s · ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  category: "art",
  // The picture is app/opengraph-image.jpg. Pages add their own with pageMeta (lib/seo).
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  // Codes from Google Search Console and Bing Webmaster Tools, set in the host's settings.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f9f5f0" },
    { media: "(prefers-color-scheme: dark)", color: "#12100d" },
  ],
};

function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2">
      <LogoMark className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" />
      <span className="flex flex-col leading-tight">
        <span className="font-display text-base font-bold tracking-tight whitespace-nowrap min-[390px]:text-lg sm:text-xl">
          Graphite <span className="text-brand-ink">&amp;</span> Wash
        </span>
        <span className="text-[0.65rem] tracking-wide whitespace-nowrap text-brand-ink/70 sm:text-xs">by Prabhakar&apos;s Perspective</span>
      </span>
    </Link>
  );
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable} ${jetbrains.variable} ${devanagari.variable} ${hindiLabel.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <SkipLink />
        <header className="sticky top-0 z-40 border-b border-fg/10 bg-canvas/85 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-shell items-center justify-between px-4 sm:px-6">
            <Logo />
            <HeaderControls hindi={HINDI_PATHS} />
          </div>
        </header>
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer logo={<Logo />} />
      </body>
    </html>
  );
}
