import type { Metadata } from "next";
import PracticeSession from "@/components/PracticeSession";
import { PageHeader } from "@/components/ui";
import { getFavoriteIds, getPracticeProfile, listClassPresets, listRefs, toLite } from "@/lib/data";
import { getDrill, matchesDrill } from "@/lib/drills";
import { hasImageFile } from "@/lib/ref-files";
import {
  ANGLES,
  CATEGORIES,
  DEFAULT_VIEWER_PRESET,
  GRID_KINDS,
  LIGHTINGS,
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
  const requestedDrill = getDrill(get("drill"));
  const drill = requestedDrill?.segments ? requestedDrill : undefined;
  const [library, favs, profile, presets] = await Promise.all([listRefs(), getFavoriteIds(), getPracticeProfile(), listClassPresets()]);
  // A timed pose with no picture can't be drawn, so those references are left out.
  const rows = library.filter(hasImageFile);
  const pinned = refSlug ? rows.find((r) => r.slug === refSlug) : undefined;

  let initialView: ViewerPreset | undefined;
  if (hasView && pinned) {
    const level = Number(get("levels"));
    const media = ["charcoal", "watercolor"].includes(get("media")) ? (get("media") as ViewerPreset["media"]) : "none";
    const paperId = PAPERS.some((p) => p.id === get("paper")) ? get("paper") : "none";
    const gridKind = GRID_KINDS.some((g) => g.id === get("grid")) ? get("grid") : "none";
    const num = (key: string, fallback: number, min: number, max: number) => {
      const n = Number(get(key));
      return get(key) && Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
    };
    const pose = DEFAULT_VIEWER_PRESET.headPose;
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
      planes: get("planes") === "1" && guide !== "figure",
      headPose: { yaw: num("yaw", pose.yaw, -110, 110), pitch: num("pitch", pose.pitch, -35, 35), lightAngle: num("light", pose.lightAngle, -150, 150) },
      guideBox: {
        x: num("guideX", 0, -50, 100),
        y: num("guideY", 0, -50, 100),
        w: num("guideW", 0, 0, 100),
        h: num("guideH", 0, 0, 100),
      },
      guideRotation: num("guideRot", 0, -60, 60),
      heads: [7, 7.5, 8].includes(Number(get("heads"))) ? Number(get("heads")) : 8,
    };
  }

  return (
    <>
      <PageHeader
        eyebrow="Timed practice"
        title={
          <>
            Draw against <span className="text-brand-ink">the clock</span>
          </>
        }
      >
        Quick poses train your eye to see the whole before the parts. Pick fixed intervals, or a class that builds from 30-second gestures to a long study, just like a live studio session.
      </PageHeader>
      <PracticeSession
        // Remount when a link changes the plan, so its filters and drill take effect.
        key={[drill?.id, preset, refSlug, requestedCategory, get("angle"), get("lighting"), get("focus")].join("|")}
        refs={(drill ? rows.filter((r) => matchesDrill(drill, r)) : rows).map(toLite)}
        favoriteIds={favs}
        profile={profile}
        savedPresets={presets.map((p) => ({ id: `custom-${p.id}`, label: p.label, description: p.description, segments: p.segments }))}
        drill={drill}
        initialAngle={isOption(ANGLES, get("angle")) ? get("angle") : ""}
        initialLighting={isOption(LIGHTINGS, get("lighting")) ? get("lighting") : ""}
        initialFocus={get("focus") === "weak"}
        initialPreset={preset}
        initialCategory={pinned?.category ?? requestedCategory}
        initialRefSlug={pinned?.slug}
        initialView={initialView}
      />
    </>
  );
}
