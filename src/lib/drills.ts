import type { RefRow } from "@/db/schema";
import type { RubricKey } from "./rubric";
import type { GuideKind, Segment } from "./taxonomy";

/** Tools switched on when a drill opens in the study workspace or practice player. */
export type StudioSetup = {
  gray?: boolean;
  levels?: 0 | 2 | 3 | 5;
  blur?: number;
  gridKind?: string;
  guide?: GuideKind;
  planes?: boolean;
  terminator?: boolean;
  plumb?: boolean;
  angle?: boolean;
};

export type Drill = {
  id: string;
  title: string;
  summary: string;
  why: string;
  level: "beginner" | "intermediate" | "advanced";
  /** The rubric line this drill trains hardest. */
  focus: RubricKey;
  minutes: number;
  studyType: string;
  medium: string;
  setup: StudioSetup;
  /** Present for drills that run as a timed session; otherwise the drill is one long study. */
  segments?: Segment[];
  filters: { category?: string[]; angle?: string[]; lighting?: string[]; tags?: string[] };
  steps: string[];
  /** What a 5 looks like for the rubric lines that matter here. */
  criteria: Partial<Record<RubricKey, string>>;
  guide?: { slug: string; label: string };
};

/** Ordered as a curriculum: measure → construct → light → edges → copy a master. */
export const DRILLS: Drill[] = [
  {
    id: "head-ladder",
    title: "Head Ladder: Tilt & Axis",
    summary: "Ten one-minute heads, then two longer ones. Ball, center line, brow line, jaw. No features.",
    why: "Most likeness errors start as a wrong tilt in the first thirty seconds.",
    level: "beginner",
    focus: "likeness",
    minutes: 16,
    studyType: "construction",
    medium: "pencil",
    setup: {},
    segments: [
      { phase: "warmup", count: 10, seconds: 60, tip: "Ball, center line, brow line, jaw. Stop there." },
      { phase: "main", count: 2, seconds: 180, tip: "Same start, then add the side plane and the eye, nose and mouth lines." },
    ],
    filters: { category: ["face"], angle: ["front", "three-quarter", "profile"] },
    steps: [
      "Look for the tilt of the whole head before you touch the paper.",
      "Draw the ball, then the center line and brow line. Those two lines are the pose.",
      "Hang the jaw from the brow line. Leave out eyes, lips and hair.",
      "At the end, mark the three heads with the best tilt.",
    ],
    criteria: { likeness: "The tilt of each head reads from across the room.", proportions: "Brow, nose base and chin are evenly spaced." },
    guide: { slug: "turning-the-head", label: "Turning the head" },
  },
  {
    id: "loomis-10",
    title: "Loomis 10-Minute Head Construction",
    summary: "One head, built from ball and side plane, then checked against the Loomis lines.",
    why: "A repeatable construction gives you a map before the details distract you.",
    level: "beginner",
    focus: "proportions",
    minutes: 10,
    studyType: "construction",
    medium: "pencil",
    setup: { guide: "loomis" },
    filters: { category: ["face"], angle: ["front", "three-quarter"], lighting: ["soft-studio", "window", "rembrandt", "butterfly"] },
    steps: [
      "Minute 0–1: check the lines sit on the head, and drag or turn them if not. Study where the ball, side plane, brow and nose base fall.",
      "Press L to hide the guide. Minutes 1–4: ball, side plane, center line, jaw.",
      "Minutes 4–8: brow, eye, nose and mouth lines, then the simplest version of each feature.",
      "Minutes 8–10: press L again and correct the one line that is furthest off.",
    ],
    criteria: { proportions: "Eyes on the halfway line and all three face thirds within a pencil-width.", likeness: "The jaw and skull shape belong to this sitter." },
    guide: { slug: "head-proportions", label: "The Loomis canon" },
  },
  {
    id: "plumb-sighting",
    title: "Plumb Line & Angle Sighting",
    summary: "Fifteen minutes of pure measuring: what sits under what, and how much each line tilts.",
    why: "Vertical alignments catch errors the eye forgives, especially in three-quarter views.",
    level: "intermediate",
    focus: "proportions",
    minutes: 15,
    studyType: "construction",
    medium: "pencil",
    setup: { plumb: true, angle: true },
    filters: { category: ["face"], angle: ["three-quarter", "profile"] },
    steps: [
      "Hang the vertical line through the tear duct. Note what it crosses at the nose wing and mouth.",
      "Put the angle tool on the two pupils and read the tilt. Guess first, then check.",
      "Sight the ear to brow tilt and the jaw line the same way.",
      "Draw only straight lines and dots at the points you measured, then connect them.",
    ],
    criteria: { proportions: "Your plumb line crosses the same landmarks as the reference." },
    guide: { slug: "features", label: "Placing the features" },
  },
  {
    id: "notan-2value",
    title: "2-Value Notan Block-In",
    summary: "Two values only: paper and dark. Every shape belongs to light or to shadow.",
    why: "If the two-value design holds up, the finished drawing will too.",
    level: "beginner",
    focus: "values",
    minutes: 10,
    studyType: "value",
    medium: "ink",
    setup: { levels: 2, blur: 3 },
    filters: { category: ["face"], lighting: ["hard-sun", "dramatic", "split", "rembrandt"] },
    steps: [
      "Move the light/shadow split until the face reads as one connected dark shape.",
      "Outline the shadow shape with straight lines. No features yet.",
      "Fill it in one flat dark. Join shadows that touch.",
      "Squint at both. Fix the silhouette of the shadow, never the details inside it.",
    ],
    criteria: { values: "Two clean values with no halftones creeping in.", edges: "Shadow shapes are simple and connected." },
    guide: { slug: "light-and-value", label: "Light and value" },
  },
  {
    id: "rim-lit-planes",
    title: "Rim-Lit Planes",
    summary: "Shade a head as flat planes. Decide which planes face the light and which turn away.",
    why: "Thinking in planes stops you copying tone and starts you modelling form.",
    level: "intermediate",
    focus: "values",
    minutes: 20,
    studyType: "value",
    medium: "charcoal",
    setup: { planes: true, gray: true },
    filters: { category: ["face"], lighting: ["golden-hour", "dramatic", "split", "hard-sun"] },
    steps: [
      "Fit the planar head to the sitter, then turn it and move its light until they match.",
      "Draw the front, side and under planes as flat facets.",
      "Give every plane one value: light, halftone or shadow.",
      "Add the rim light last, as the thinnest and brightest plane.",
    ],
    criteria: { values: "Side and under planes are clearly darker than front planes.", edges: "Plane changes are crisp and the rim is the sharpest edge." },
    guide: { slug: "portrait-lighting", label: "Portrait lighting" },
  },
  {
    id: "hand-blocks",
    title: "Hand Blocks: Palm, Wedge, Mitten",
    summary: "Eight one-minute hands in three simple shapes, then three longer ones with the fingers divided.",
    why: "Hands go wrong when the fingers come first. Fast repeats teach you to place the big shapes before the details.",
    level: "beginner",
    focus: "proportions",
    minutes: 20,
    studyType: "construction",
    medium: "pencil",
    setup: {},
    segments: [
      { phase: "warmup", count: 8, seconds: 60, tip: "Palm block, thumb wedge, one mitten for the fingers. No separate fingers yet." },
      { phase: "main", count: 3, seconds: 240, tip: "Same start, then draw the joint arcs across the mitten and divide it into fingers." },
    ],
    filters: { category: ["hands"] },
    steps: [
      "Find the angle of the wrist and forearm first. The hand grows out of that line.",
      "Draw the palm as a block, then add the thumb as a wedge on its side.",
      "Draw all four fingers as one mitten. Copy its outside edge, not each finger.",
      "In the longer poses, draw arcs through the joints before you split the mitten.",
    ],
    criteria: { proportions: "The middle finger is about half the hand and the knuckles lie on an arc.", likeness: "The gesture reads even before the fingers are divided." },
    guide: { slug: "drawing-hands", label: "Drawing hands" },
  },
  {
    id: "profile-turn",
    title: "Turning Away: Profile & Lost Profile",
    summary: "Six two-minute heads from the angles most students avoid.",
    why: "Profiles expose weak skull and ear placement. Short poses keep the stakes low.",
    level: "intermediate",
    focus: "proportions",
    minutes: 15,
    studyType: "construction",
    medium: "pencil",
    setup: {},
    segments: [
      { phase: "warmup", count: 3, seconds: 60, tip: "One contour from hairline to chin, then the back of the skull." },
      { phase: "main", count: 6, seconds: 120, tip: "The head is as deep as it is tall. Place the ear behind the halfway line." },
    ],
    filters: { category: ["face", "figure"], angle: ["profile", "lost-profile"] },
    steps: [
      "Box the head first: in profile it is almost square.",
      "Place the ear just behind the vertical midpoint, between brow and nose base.",
      "Sight the slope from forehead to chin before drawing the nose.",
    ],
    criteria: { proportions: "The skull has enough depth behind the ear.", likeness: "The slope from forehead to chin is this sitter’s." },
    guide: { slug: "turning-the-head", label: "Turning the head" },
  },
  {
    id: "edge-hunt",
    title: "Edge Hunt: Terminator vs Cast Shadow",
    summary: "Map which shadow edges are soft and which are hard, then draw only those two kinds.",
    why: "Soft terminators turn the form. Hard cast shadows describe what blocks the light.",
    level: "advanced",
    focus: "edges",
    minutes: 20,
    studyType: "value",
    medium: "charcoal",
    setup: { terminator: true, gray: true },
    filters: { category: ["face"], lighting: ["window", "rembrandt", "dramatic", "split"] },
    steps: [
      "Study the overlay: orange turns softly, cyan is hard. Then press T to hide it.",
      "Block in the shadow shape with one even tone.",
      "Soften the terminators with a finger or brush. Leave the cast shadows crisp.",
      "Lose at least two edges completely. Turn the overlay back on and compare.",
    ],
    criteria: { edges: "Every terminator is softer than every cast shadow, with two edges fully lost.", values: "The core shadow is the darkest part of the form shadow." },
    guide: { slug: "light-and-value", label: "Light and value" },
  },
  {
    id: "master-copy",
    title: "Master Copy Value Study",
    summary: "Copy the value structure of a painting in five steps of gray. Design, not surface.",
    why: "Copying shows you what a master chose to leave out.",
    level: "advanced",
    focus: "values",
    minutes: 30,
    studyType: "value",
    medium: "pencil",
    setup: { levels: 5, gridKind: "thirds" },
    filters: { tags: ["painting"] },
    steps: [
      "Make a five-step value scale in the margin.",
      "Block in the three biggest shapes against the thirds grid.",
      "Match each shape to one step of your scale. Darkest and lightest first.",
      "Press V to cycle back to full color and note one thing the master simplified.",
    ],
    criteria: { values: "Each big shape sits on the right step of the scale.", proportions: "The big shapes cross the thirds grid where the original does." },
    guide: { slug: "pencil-workflow", label: "Graphite workflow" },
  },
];

export function getDrill(id: string | null | undefined): Drill | undefined {
  return id ? DRILLS.find((d) => d.id === id) : undefined;
}

type Matchable = Pick<RefRow, "category" | "angle" | "lighting"> & { tags?: string[] };

export function matchesDrill(d: Drill, r: Matchable): boolean {
  const { category, angle, lighting, tags } = d.filters;
  return (
    (!category || category.includes(r.category)) &&
    (!angle || angle.includes(r.angle)) &&
    (!lighting || lighting.includes(r.lighting)) &&
    (!tags || tags.some((t) => r.tags?.includes(t)))
  );
}

export const drillHref = (d: Drill, slug: string) => (d.segments ? `/practice?drill=${d.id}` : `/library/${slug}?drill=${d.id}`);
