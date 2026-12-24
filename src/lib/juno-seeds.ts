import { muse } from "./muse-seeds";
import type { StudyDraft } from "./study-set-drafts";

/** A second invented model: modern clothes, bare architecture and flat color, for learning big graphic shapes. */
const pose = (name: string) => ({ ...muse(`juno-${name}`), who: ["woman", "young-adult"] as ["woman", "young-adult"], category: "figure" as const });
const HER = ["black-hair", "braids", "fringe", "blue", "modern-fashion", "contemporary-art", "minimal"];

export const juno: StudyDraft[] = [
  {
    ...pose("gallery"), title: "Juno: Blue Coat, Orange Circle",
    description: "In a white gallery a woman with black and blue braids stands in a sculptural cobalt coat before a huge orange circle.",
    view: ["full-body", "front", "soft-studio", "beginner"], tags: [...HER, "gallery", "standing", "coat", "orange", "pink", "direct-gaze", "hand-on-shoulder", "flat-color", "complementary-colors"],
    focus: "Treat it as a cut-paper picture: circle, coat, trousers, floor. Five flat shapes in the right places already look like her.",
    landmarks: ["The head sits inside the lower right of the circle", "The round sleeves are wider than the hips", "The slanted hem points down to one side"],
  },
  {
    ...pose("stairs"), title: "Juno: White Pleats on Concrete",
    description: "She leans back across a wide concrete staircase in a white pleated dress, while a sharp triangle of sun falls on the wall.",
    view: ["full-body", "three-quarter", "hard-sun", "advanced"], tags: [...HER, "architecture", "concrete", "stairs", "reclining", "seated", "white", "pleats", "direct-gaze", "geometric", "hands", "diagonal"],
    focus: "Find the long slope from her head down to the front shoe. The stairs run the same way, so check one against the other.",
    landmarks: ["The triangle of light points above the raised knee", "All pleats of the skirt spread out from the hip", "The elbow behind her rests one step higher than her seat"],
  },
];
