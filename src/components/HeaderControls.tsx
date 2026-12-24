"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { Moon, Plus, Sun, Volume2, VolumeX } from "lucide-react";
import { LanguageLink } from "@/components/Language";
import MobileMenu from "@/components/MobileMenu";
import { feedbackOn, setFeedback, tick } from "@/lib/feedback";
import { pathLang, WORDS, type Words } from "@/lib/i18n";

const CHANGED = "gw-settings";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  window.addEventListener(CHANGED, cb);
  mq.addEventListener("change", cb);
  return () => {
    window.removeEventListener(CHANGED, cb);
    mq.removeEventListener("change", cb);
  };
};
const isDark = () => {
  const chosen = document.documentElement.dataset.theme;
  return chosen ? chosen === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
};

/** Theme and sound switches. The theme follows the device until someone picks one. */
function SettingsButtons({ t }: { t: Words }) {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);
  const sound = useSyncExternalStore(subscribe, feedbackOn, () => true);

  // Every primary button gives the same quiet tick, so no component has to remember to.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = e.target instanceof Element ? e.target.closest(".btn-primary") : null;
      if (el && !(el instanceof HTMLButtonElement && el.disabled)) tick();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <div className="flex items-center">
      <button
        type="button"
        className="btn-ghost w-10 px-0 pointer-coarse:w-11"
        aria-label={dark ? t.light : t.dark}
        title={dark ? t.light : t.dark}
        onClick={() => {
          const next = dark ? "light" : "dark";
          document.documentElement.dataset.theme = next;
          try {
            localStorage.setItem("gw-theme", next);
          } catch {
            /* private browsing */
          }
          window.dispatchEvent(new Event(CHANGED));
        }}
      >
        {dark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      </button>
      <button
        type="button"
        className="btn-ghost w-10 px-0 pointer-coarse:w-11"
        aria-pressed={sound}
        aria-label={t.sounds}
        title={sound ? t.soundsOff : t.soundsOn}
        onClick={() => {
          setFeedback(!sound);
          tick();
          window.dispatchEvent(new Event(CHANGED));
        }}
      >
        {sound ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
      </button>
    </div>
  );
}

export function SkipLink() {
  const lang = pathLang(usePathname());
  return (
    <a href="#main" lang={lang} className="btn-primary fixed start-4 top-3 z-[60] -translate-y-20 focus:translate-y-0">
      {WORDS[lang].skip}
    </a>
  );
}

/** Navigation, language, theme and sound. `hindi` lists the addresses that have a Hindi version. */
export function HeaderControls({ hindi }: { hindi: string[] }) {
  const pathname = usePathname();
  const lang = pathLang(pathname);
  const t = WORDS[lang];
  const items = Object.entries(t.nav).map(([href, label]) => ({ href, label, here: pathname.startsWith(href) }));
  return (
    <div lang={lang} className="flex items-center gap-1">
      <nav aria-label={t.main} className="hidden items-center xl:flex">
        {items.map((n) => (
          <Link key={n.href} href={n.href} aria-current={n.here ? "page" : undefined} className={`btn-ghost px-2 whitespace-nowrap ${n.here ? "bg-brand/10 text-brand-ink hover:text-brand-ink" : ""}`}>
            {n.label}
          </Link>
        ))}
      </nav>
      <LanguageLink hindi={hindi} className="btn-ghost hidden sm:inline-flex" />
      <SettingsButtons t={t} />
      <Link href="/upload" className="btn-primary ms-2 hidden px-3.5 whitespace-nowrap xl:inline-flex">
        <Plus className="h-4 w-4" /> {t.addReference}
      </Link>
      <MobileMenu items={items} words={t}>
        <LanguageLink hindi={hindi} className="flex min-h-11 items-center rounded-lg px-3 text-sm font-semibold text-brand-ink hover:bg-fg/5 sm:hidden" />
      </MobileMenu>
    </div>
  );
}
