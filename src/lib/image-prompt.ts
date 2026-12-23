// Turns the study choices (subject, framing, angle, light, sitter) into a prompt for an image
// generator, so the picture matches the labels it is saved with. Client-safe.

import type { Option } from "./taxonomy";

export type PromptChoices = { category: string; shot: string; angle: string; lighting: string; gender: string; ageGroup: string; look: string };

const SHOT: Record<string, string> = {
  "close-up": "close-up of the face filling the frame",
  "head-shoulders": "head and shoulders framing",
  "half-body": "half-length framing from the waist up",
  "full-body": "full-length framing with head, hands and feet inside the picture",
  sheet: "character turnaround sheet of the same person from the front, three-quarter and side on a plain background, evenly spaced",
  scene: "wide view of the whole scene",
};

const ANGLE: Record<string, string> = {
  front: "facing the camera straight on",
  "three-quarter": "head turned to a three-quarter view",
  profile: "strict side profile",
  "lost-profile": "head turned away from the camera so only the cheek, ear and jaw line show",
  multi: "several views of the same person",
};

const LIGHT: Record<string, string> = {
  rembrandt: "Rembrandt lighting, one key light high at 45 degrees, a small triangle of light on the shadow-side cheek",
  butterfly: "butterfly lighting, key light high and in front, a small shadow under the nose",
  split: "split lighting from 90 degrees, one half of the face lit and the other half in shadow",
  window: "soft daylight from one large window at the side",
  "hard-sun": "hard direct sunlight with crisp cast shadows",
  "golden-hour": "low golden hour sun with a warm rim light",
  "soft-studio": "soft, even studio light with clear forms",
  dramatic: "chiaroscuro, one strong light source, deep shadows and lost edges",
  "warm-ambient": "warm lamplight",
};

export const LOOKS: (Option & { text: string })[] = [
  { value: "photo", label: "Photograph", text: "realistic photograph, natural skin texture, sharp focus" },
  { value: "oil", label: "Oil painting", text: "traditional oil painting, visible brushwork" },
  { value: "watercolor", label: "Watercolor", text: "watercolor painting, transparent washes on textured paper" },
  { value: "graphite", label: "Pencil drawing", text: "graphite pencil drawing on cream paper, careful hatching" },
];

const AGE: Record<string, string> = { "young-adult": "adult in their late twenties", adult: "adult in their forties", senior: "older adult in their seventies" };

/** Who or what the picture shows, then how it is framed and lit. Generators weigh early words most. */
export function buildPrompt(details: string, c: PromptChoices): string {
  const look = LOOKS.find((l) => l.value === c.look)?.text;
  const own = details.trim().replace(/[\s.,]+$/, "").slice(0, 700);
  if (c.category === "setting") return [own, "empty place with no people", LIGHT[c.lighting], look].filter(Boolean).join(", ");
  const person = `one ${c.gender === "man" ? "man" : "woman"}, ${AGE[c.ageGroup] ?? "adult"}`;
  if (c.category === "hands") {
    return [`close study of the hands of ${person}`, own, "correct hands with five fingers", LIGHT[c.lighting], look].filter(Boolean).join(", ");
  }
  const backdrop = /background|backdrop|wall|room|studio|street|garden|outdoor/i.test(own) ? "" : "plain uncluttered background";
  return [person, own, SHOT[c.shot], ANGLE[c.angle], LIGHT[c.lighting], look, backdrop].filter(Boolean).join(", ");
}

/** Added to every request, whatever the person typed. */
export function withSafety(prompt: string, category: string): string {
  const text = prompt.trim().slice(0, 1400);
  return category === "setting" ? `${text}, no people, no text` : `${text}, adult subject, fully clothed, tasteful non-explicit picture, natural anatomy, no text`;
}

export const AVOID = "nudity, explicit content, minors, child, violence, gore, distorted anatomy, extra fingers, extra limbs, deformed hands, crossed eyes, text, logo, watermark, blurry, low quality";

const BLOCKED = /\b(child(?:ren|like)?|kids?|toddler|bab(?:y|ies)|infant|teen(?:s|age|aged|ager|agers)?|pre-?teen|under-?age|minors?|school(?:girl|boy)s?|nude|nudity|naked|topless|nsfw|erotic)\b/i;

/** The word that stops a request, or null. Both generators are for clothed adults only here. */
export const blockedWord = (text: string): string | null => BLOCKED.exec(text)?.[0] ?? null;
