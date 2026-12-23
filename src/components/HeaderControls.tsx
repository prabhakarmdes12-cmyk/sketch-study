"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { Moon, Sun, Volume2, VolumeX } from "lucide-react";
import { feedbackOn, setFeedback, tick } from "@/lib/feedback";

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
export function SettingsButtons() {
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
        aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
        title={dark ? "Switch to light theme" : "Switch to dark theme"}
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
        aria-label="Interface sounds"
        title={sound ? "Turn interface sounds off" : "Turn interface sounds on"}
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

export function NavLinks({ items }: { items: { href: string; label: string }[] }) {
  const pathname = usePathname();
  return items.map((n) => {
    const here = pathname.startsWith(n.href);
    return (
      <Link key={n.href} href={n.href} aria-current={here ? "page" : undefined} className={`btn-ghost ${here ? "bg-brand/10 text-brand-ink hover:text-brand-ink" : ""}`}>
        {n.label}
      </Link>
    );
  });
}
