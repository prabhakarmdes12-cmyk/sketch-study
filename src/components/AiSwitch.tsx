"use client";

import { useRouter } from "next/navigation";
import { useOptimistic, useTransition } from "react";
import { EyeOff } from "lucide-react";
import { NO_AI_COOKIE } from "@/lib/taxonomy";
import { studioWord } from "@/lib/studio-words";

/** Hides AI pictures everywhere on the site. The choice is remembered in this browser for a year. */
export function AiSwitch({ on, className = "", lang = "en" }: { on: boolean; className?: string; lang?: "en" | "hi" }) {
  const router = useRouter();
  const [shown, setShown] = useOptimistic(on);
  const [pending, startTransition] = useTransition();
  return (
    <button
      type="button"
      aria-pressed={shown}
      aria-busy={pending}
      onClick={() =>
        startTransition(() => {
          setShown(!on);
          document.cookie = `${NO_AI_COOKIE}=${on ? "" : "1"}; path=/; max-age=${on ? 0 : 31_536_000}; samesite=lax`;
          router.refresh();
        })
      }
      className={`tool-btn rounded-full px-4 py-2 text-sm ${shown ? "tool-btn-on" : ""} ${className}`}
    >
      <EyeOff className="h-3.5 w-3.5" /> {studioWord("hideAiPictures", lang)}
    </button>
  );
}
