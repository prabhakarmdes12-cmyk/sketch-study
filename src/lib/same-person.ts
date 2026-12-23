/**
 * Photographs of one person from different sides, in the order they are shown. A reference page
 * lists the others, so a head can be drawn from several angles without changing the sitter.
 */
const SETS: string[][] = [
  ["moustache-front", "moustache-left", "moustache-right", "moustache-left-smile", "moustache-black-shirt-left", "moustache-black-shirt-front", "moustache-black-shirt-smile"],
  ["silver-hair-three-quarter", "silver-hair-profile", "silver-hair-smiling-profile"],
  ["linen-shirt-three-quarter", "linen-shirt-profile", "linen-shirt-curtain"],
  ["white-sweater-front", "white-sweater-at-glass"],
  ["star-monica-bellucci", "star-monica-bellucci-nehr", "star-monica-bellucci-2009"],
  ["star-aishwarya-rai", "star-aishwarya-rai-cannes"],
  ["star-deepika-padukone", "star-deepika-padukone-cannes"],
  ["star-lupita-nyongo", "star-lupita-nyongo-2026"],
  ["world-gold-nath-teal", "india-pearl-nath-dark-leaves"],
  ["star-penelope-cruz", "star-penelope-cruz-venice"],
];

export const samePerson = (slug: string): string[] => SETS.find((set) => set.includes(slug)) ?? [];
