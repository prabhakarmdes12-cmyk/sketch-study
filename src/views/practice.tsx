import PracticeSession from "@/components/PracticeSession";
import { PageHeader } from "@/components/ui";
import { archivePool, archiveQuery, describeArchive } from "@/lib/archive";
import { toLite } from "@/lib/data";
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
import type { Store } from "@/lib/store";
import type { ViewInput } from "./types";
import { WASH_STYLES } from "@/lib/watercolor";
import { CHARCOAL_STYLES } from "@/lib/charcoal";
import { OIL_PASTEL_STYLES } from "@/lib/oilpastel";
import { PAINT_STAGES } from "@/lib/paint-kit";
import { readTune } from "@/lib/paint-tune";

export async function PracticeView(store: Store, { query: sp, noAi = false, lang }: ViewInput) {
  const get = (key: string) => (typeof sp[key] === "string" ? (sp[key] as string) : "");
  const preset = get("preset") || undefined;
  const requestedCategory = isOption(CATEGORIES, get("category")) ? get("category") : undefined;
  const refSlug = get("ref").slice(0, 100) || undefined;
  const hasView = get("view") === "1";
  const requestedDrill = getDrill(get("drill"));
  const drill = requestedDrill?.segments ? requestedDrill : undefined;
  const museumQuery = get("archive") === "1" && !drill && !refSlug ? archiveQuery(sp) : undefined;
  const museum = museumQuery && archivePool(museumQuery);
  const [library, favs, profile, presets] = await Promise.all([store.listRefs(), store.getFavoriteIds(), store.getPracticeProfile(), store.listClassPresets()]);
  // A timed pose with no picture can't be drawn, so those references are left out.
  const rows = library.filter(hasImageFile);
  // Looked up on its own: someone can start from an AI picture's page while those are hidden.
  const asked = refSlug ? await store.getRefBySlug(refSlug) : undefined;
  const pinned = asked && hasImageFile(asked) ? asked : undefined;
  if (pinned && !rows.some((r) => r.id === pinned.id)) rows.push(pinned);

  let initialView: ViewerPreset | undefined;
  if (hasView && pinned) {
    const level = Number(get("levels"));
    const media = ["charcoal", "watercolor", "oilpastel"].includes(get("media")) ? (get("media") as ViewerPreset["media"]) : "none";
    const paperId = PAPERS.some((p) => p.id === get("paper")) ? get("paper") : "none";
    const gridKind = GRID_KINDS.some((g) => g.id === get("grid")) ? get("grid") : "none";
    const num = (key: string, fallback: number, min: number, max: number) => {
      const n = Number(get(key));
      return get(key) && Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : fallback;
    };
    const pose = DEFAULT_VIEWER_PRESET.headPose;
    const guide = ["loomis", "ratios", "figure"].includes(get("guide")) ? (get("guide") as ViewerPreset["guide"]) : "none";
    initialView = {
      ...DEFAULT_VIEWER_PRESET,
      gray: get("gray") === "1",
      levels: ([0, 2, 3, 5].includes(level) ? level : 0) as ViewerPreset["levels"],
      shift: num("shift", 0, -0.3, 0.3),
      blur: num("blur", 0, 0, 16),
      media,
      wash: WASH_STYLES.find((w) => w.value === get("wash"))?.value ?? "balanced",
      coal: CHARCOAL_STYLES.find((c) => c.value === get("coal"))?.value ?? "soft",
      pastel: OIL_PASTEL_STYLES.find((p) => p.value === get("pastel"))?.value ?? "bold",
      stage: PAINT_STAGES.find((s) => String(s) === get("stage")) ?? 4,
      tune: readTune(get("mix")),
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
      guideRotation: num("guideRot", 0, -180, 180),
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
        key={[drill?.id, preset, refSlug, requestedCategory, get("angle"), get("lighting"), get("focus"), museumQuery?.toString()].join("|")}
        refs={(museum ? museum.rows : drill ? rows.filter((r) => matchesDrill(drill, r)) : rows).map(toLite)}
        archive={museum && { total: museum.total, label: describeArchive(museumQuery), query: museumQuery.toString() }}
        favoriteIds={favs}
        profile={profile}
        savedPresets={presets.map((p) => ({ id: `custom-${p.id}`, label: p.label, description: p.description, segments: p.segments }))}
        drill={drill}
        noAi={noAi}
        lang={lang === "hi" ? "hi" : "en"}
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
