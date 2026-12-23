import type { Metadata } from "next";
import PracticeSession from "@/components/PracticeSession";
import { PageHeader } from "@/components/ui";
import { getFavoriteIds, listRefs, toLite } from "@/lib/data";
import {
  CATEGORIES,
  DEFAULT_VIEWER_PRESET,
  GRID_KINDS,
  PAPERS,
  isOption,
  type ViewerPreset,
} from "@/lib/taxonomy";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Timed practice" };

type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function PracticePage({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const get = (key: string) => (typeof sp[key] === "string" ? (sp[key] as string) : "");
  const preset = get("preset") || undefined;
  const requestedCategory = isOption(CATEGORIES, get("category")) ? get("category") : undefined;
  const refSlug = get("ref").slice(0, 100) || undefined;
  const hasView = get("view") === "1";
  const [rows, favs] = await Promise.all([listRefs(), getFavoriteIds()]);
  const pinned = refSlug ? rows.find((r) => r.slug === refSlug) : undefined;

  let initialView: ViewerPreset | undefined;
  if (hasView && pinned) {
    const level = Number(get("levels"));
    const media = ["charcoal", "watercolor"].includes(get("media")) ? (get("media") as ViewerPreset["media"]) : "none";
    const paperId = PAPERS.some((p) => p.id === get("paper")) ? get("paper") : "none";
    const gridKind = GRID_KINDS.some((g) => g.id === get("grid")) ? get("grid") : "none";
    const num = (key: string, fallback: number, min: number, max: number) => {
      const n = Number(get(key));
      return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
    };
    const guide = ["loomis", "figure"].includes(get("guide")) ? (get("guide") as "loomis" | "figure") : "none";
    initialView = {
      ...DEFAULT_VIEWER_PRESET,
      gray: get("gray") === "1",
      levels: ([0, 2, 3, 5].includes(level) ? level : 0) as ViewerPreset["levels"],
      shift: num("shift", 0, -0.3, 0.3),
      blur: num("blur", 0, 0, 16),
      media,
      gridKind,
      gridDark: get("gridDark") === "1",
      paperId,
      landscape: get("landscape") === "1",
      flip: get("flip") === "1",
      zoom: num("zoom", 1, 1, 6),
      panX: num("panX", 0, -1, 1),
      panY: num("panY", 0, -1, 1),
      guide,
      guideBox: {
        x: num("guideX", 0, -50, 100),
        y: num("guideY", 0, -50, 100),
        w: num("guideW", 0, 0, 100),
        h: num("guideH", 0, 0, 100),
      },
      guideRotation: num("guideRot", 0, -40, 40),
      heads: [7, 7.5, 8].includes(Number(get("heads"))) ? Number(get("heads")) : 8,
    };
  }

  return (
    <>
      <PageHeader
        eyebrow="Timed practice"
        title={
          <>
            Draw against <span className="text-sienna italic">the clock</span>
          </>
        }
      >
        Quick poses train your eye to see the whole before the parts. Pick fixed intervals, or a class that builds from 30-second gestures to a long study, just like a live studio session.
      </PageHeader>
      <PracticeSession
        refs={rows.map(toLite)}
        favoriteIds={favs}
        initialPreset={preset}
        initialCategory={pinned?.category ?? requestedCategory}
        initialRefSlug={pinned?.slug}
        initialView={initialView}
      />
    </>
  );
}
