import type { StudioSetup } from "./drills";
import type { StudioWordKey } from "./studio-words";

/** The four focused study modes. "all" shows every tool, as before. */
export type StudyMode = "construction" | "values" | "color" | "critique";
export type ModeChoice = StudyMode | "all";

/** The tool panel's sections. Each is shown by the modes listed in `SECTION_MODES`. */
export type ModeSection = "measure" | "guide" | "grid" | "values" | "paint" | "compare" | "paper";

const SECTION_MODES: Record<ModeSection, StudyMode[]> = {
  measure: ["construction"],
  guide: ["construction"],
  grid: ["construction"],
  values: ["values"],
  paint: ["color"],
  compare: ["critique"],
  paper: [],
};

export const STUDY_MODES: { value: ModeChoice; label: StudioWordKey; hint?: StudioWordKey }[] = [
  { value: "construction", label: "modeConstruction", hint: "modeConstructionHint" },
  { value: "values", label: "modeValues", hint: "modeValuesHint" },
  { value: "color", label: "modeColor", hint: "modeColorHint" },
  { value: "critique", label: "modeCritique", hint: "modeCritiqueHint" },
  { value: "all", label: "modeAll" },
];

/** Whether a tool section is visible under the chosen mode. "all" shows everything. */
export function sectionVisible(mode: ModeChoice, section: ModeSection): boolean {
  return mode === "all" || SECTION_MODES[section].includes(mode);
}

/**
 * The mode a session opens in. A drill opens in the mode it trains: value or shadow work first, then
 * paint for any non-pencil medium, otherwise construction. Without a drill, construction.
 */
export function defaultMode(setup?: StudioSetup, medium?: string): StudyMode {
  if (!setup) return "construction";
  if (setup.levels || setup.blur || setup.terminator) return "values";
  if (medium && medium !== "pencil") return "color";
  return "construction";
}

/** Whether a string from a URL is a mode this selector knows. */
export function isModeChoice(v: unknown): v is ModeChoice {
  return typeof v === "string" && STUDY_MODES.some((m) => m.value === v);
}
