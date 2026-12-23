/**
 * Builds data/archive.json.gz, the index behind /archive, from the National Gallery of Art's open
 * data (CC0), and from a list of open access works at the Met and Cleveland. Only pictures their
 * museum marks as open access are kept. No picture is downloaded.
 *
 *   git clone --depth 1 https://github.com/NationalGalleryOfArt/opendata /tmp/nga
 *   git clone --depth 1 https://github.com/dris1153/color-walk /tmp/color-walk
 *   npx tsx scripts/build-archive.ts /tmp/nga/data /tmp/color-walk/public/index
 *
 * Angle, framing, sitter and hands are read from the gallery's written description of each work.
 * A detail the description doesn't state is left empty, never guessed.
 */
import { createReadStream, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { gzipSync } from "node:zlib";
import { ID_SPACE, type ArchiveRecord } from "../src/lib/archive-types";

const [from, others] = process.argv.slice(2);
if (!from || !others) throw new Error("Give the National Gallery of Art data folder, then the folder of the other museums' lists.");

/** Reads a CSV with quoted fields, which may hold commas, quotes and line breaks. */
async function* rows(file: string): AsyncGenerator<Record<string, string>> {
  let header: string[] | undefined;
  let row: string[] = [];
  let field = "";
  let quoted = false;
  let closing = false;
  for await (const chunk of createReadStream(join(from, file), "utf8")) {
    for (const c of chunk as string) {
      if (quoted && !closing) {
        if (c === '"') closing = true;
        else field += c;
        continue;
      }
      if (closing) {
        closing = false;
        if (c === '"') {
          field += c;
          continue;
        }
        quoted = false;
      }
      if (c === '"') quoted = true;
      else if (c === "," || c === "\n") {
        row.push(field);
        field = "";
        if (c === "\n") {
          if (!header) header = row.map((h) => h.trim());
          else yield Object.fromEntries(header.map((h, i) => [h, row[i] ?? ""]));
          row = [];
        }
      } else if (c !== "\r") field += c;
    }
  }
}

const MEDIA: Record<string, ArchiveRecord["m"]> = { Painting: "painting", Drawing: "drawing", Print: "print", Sculpture: "sculpture", Photograph: "photograph" };

/** Subjects this library leaves out: nudity, violence, demeaning pictures, and works about children. */
const UNSUITABLE =
  /\b(nudes?|nudity|naked|bare[- ]?(breast|chest|buttock|torso|shoulder)\w*|(?:bare|exposed) (?:upper body|chest|breasts?|torso|skin)|shirtless|breasts?|topless|genital\w*|penis|buttocks|unclothed|undress\w*|disrob\w*|loincloth|crucifi\w*|christ on the cross|corpse|dead|death|dying|skulls?|skeleton|behead\w*|severed|decapitat\w*|blood\w*|wounds?|wounded|martyr\w*|hanged|hanging man|execution\w*|tortur\w*|rape|slaves?|enslaved|slavery|negro\w*|savages?|minstrel|blackface|caricatur\w*|grotesque\w*|satyr\w*|demons?|devils?|monster|exaggerated|flay\w*|anatom\w*|écorché|electri\w*|venus|bathers?|bathing|danaë|leda|odalisque|susanna|nymphs?|lucretia|andromeda|galatea|eve|bacch\w*|priap\w*|silenus|hercules|adam|sebastian|nue?s?|académie|academy|academic study|life study|partially (?:clothed|covered|draped|dressed|exposed)|(?:minimal|no|without|not wearing(?: any)?|lack of)(?: visible)? cloth\w*|not wearing (?:a|any) (?:shirt|top)|shoulders? (?:is |are |left )?bare|muscular|muscles?|musculature|expos(?:es|ed|ing)|flagellation|triton|hesperides|aether|cupids?|apollo|mars|neptune|prometheus|samson|saint jerome|orpheus|gladiator|wrestlers?|boxers?|skeletal|omphale|torso of|in chains|shackle\w*|punish\w*|crimes?)\b/i;
/** A figure shown below the shoulders must be described as wearing something. */
const CLOTHED = /\b(?:wears?|wearing|dressed|clad|clothing|clothes|cloak\w*|coat|jacket|dress|gown|robes?|tunic|suit|uniform|shirt|blouse|skirt|shawl|garments?|attire|costume|armou?r|cape|mantle|habit|kimono|sari|trousers|apron|vest|waistcoat|doublet)\b/i;
const YOUNG = /\b(child(?:ren|hood)?|bab(?:y|ies)|infant|toddler|boys?|girls?|cherub\w*|putt[oi]|angels?|teen\w*|youths?|youthful|schoolboy|schoolgirl|daughters?|sons? of|young (?:person|student|prince|princess|male|female|saint|king|queen)|adolescen\w*|kid)\b/i;
/** Artists whose photographs here record medical trials or unclothed motion studies. */
const LEFT_OUT = /Duchenne|Muybridge/;
const CROWD = /\b(?:two|three|four|five|six|seven|eight|several|multiple|many|numerous|various|groups? of|crowds?|couple|pair) (?:\w+[ -]){0,3}?(?:people|men|women|figures|individuals|persons|faces|heads|portraits|busts|soldiers|musicians|riders|dancers|studies|sketches)\b|\b(?:another|second|other) (?:\w+ ){0,2}(?:person|man|woman|figure|individual|people|men|women|figures)\b|\b(?:on|to) the (?:left|right), (?:a|the|another) (?:man|woman|person|figure)\b.*\bon the (?:left|right)\b/i;
const PERSON = /\b(?:man|woman|person|individual|figure|lady|gentleman|bust|sitter|he|she)\b/i;

const PATTERNS = {
  back: /\bback (?:is )?(?:turned )?(?:to|toward|facing) (?:us|the viewer)|\b(?:seen|shown|viewed|depicted|view|portrayed) from (?:behind|the back|the rear)|\bfac(?:es|ing) away\b|\bturned away from (?:us|the viewer)/i,
  profile: /\b(?:in|into) (?:\w+ )?profile\b|\b(?:side|left|right|full|strict) profile\b|\bprofile (?:view|portrait|of|facing|bust)\b|['’]s (?:\w+ )?profile\b|\bprofile\b(?=[^.]*\bfac(?:ing|es) (?:to )?(?:the |our )?(?:left|right))/i,
  threeQuarter:
    /\b(?:three|3)[- ]?(?:quarters?|\/4)[- ](?:view|profile|turn|angle|pose|portrait|face|perspective)|\bpartial profile\b|\b(?:a )?slight(?:ly)? (?:turn|turned|angled|tilt|tilted)\b|\b(?:head|face|body|torso|he|she|person|man|woman|figure|individual|sitter|shoulders)\b[^.;]{0,40}\b(?:angled|turned|turns|tilted|rotated|faces|facing|looks|looking|gazes|gazing)(?: \w+){0,3}? (?:to |toward |towards )?(?:our |the |his |her |their )?(?:left|right)\b/i,
  front: /\b(?:faces|facing) (?:and look(?:s|ing) (?:out )?at )?(?:us|the viewer|forward|front|the front|directly|straight|the camera)\b|\bfrontal\b|\bfront[- ]facing\b|\b(?:looks?|looking|gaz(?:es|ing)|star(?:es|ing)|gaze)(?: \w+){0,2} (?:at|to|toward|towards) (?:us|the viewer|the camera)\b|\bstraight ahead\b/i,
};

function angleOf(t: string): string {
  // "Three-quarter profile" and "partial profile" are not side views.
  const plain = t.replace(/\b(?:three|3)[- ]?(?:quarters?|\/4)[- ]profile|\bpartial(?:ly in)? profile/gi, "three-quarter view");
  if (PATTERNS.back.test(plain)) return "lost-profile";
  if (PATTERNS.profile.test(plain)) return "profile";
  if (PATTERNS.threeQuarter.test(plain)) return "three-quarter";
  if (PATTERNS.front.test(plain)) return "front";
  return "";
}

function shotOf(t: string, title: string): string {
  if (/\b(?:shoulders?|chest|bust|neck|collarbones?) (?:up|upwards?)\b|\bhead[- ]and[- ]shoulders\b|\b(?:upper chest|upper torso) up/i.test(t)) return "head-shoulders";
  if (/\b(?:waist|hips?|thighs?|knees?|torso|elbows?|lap|mid-?section|stomach|ribs) (?:up|upwards?)\b|\bhalf[- ]length\b|\bupper body\b|\bthree-quarters?[- ]length\b|\bhalf[- ]body\b/i.test(t)) return "half-body";
  if (/\bfull[- ](?:length|body|figure)\b|\bhead to toe\b|\bstanding (?:figure|man|woman|person)\b/i.test(t) || /\b(?:shoes|boots|bare feet|sandals|slippers|stockings)\b/i.test(t)) return "full-body";
  if (/\b(?:close-up|face fills|close up)\b/i.test(t) || /^(?:head|study of (?:a |the )?head|face) (?:of|study)\b|\bhead of an?\b|\bstudy of a head\b/i.test(title)) return "head-shoulders";
  if (/\bbust\b/i.test(title) || /\bbust (?:of|portrait|sculpture)\b/i.test(t)) return "head-shoulders";
  if (/\b(?:is |are )?(?:stands|standing|seated|sits|sitting|kneel\w*|reclin\w*|walk\w*|danc\w*|leans|leaning|lying|crouch\w*)\b/i.test(t)) return "full-body";
  return "";
}

function genderOf(t: string, title: string): string {
  const all = `${title}. ${t}`;
  const w = (all.match(/\b(?:woman|lady|she|her|hers|girl|mrs|madame|queen|duchess|countess|madonna|virgin|mary)\b/gi) ?? []).length;
  const m = (all.match(/\b(?:man|gentleman|he|his|him|mr|sir|king|duke|bearded|beard|mustache|moustache|monsieur)\b/gi) ?? []).length;
  return w && w > m * 2 ? "woman" : m && m > w * 2 ? "man" : "";
}

/** The first whole sentences, up to about 420 characters. */
function shorten(t: string): string {
  const clean = t.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
  if (clean.length <= 420) return clean;
  const cut = clean.slice(0, 420);
  const end = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf(".” "));
  return end > 160 ? cut.slice(0, end + 1) : `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

const OPENING = /^(?:the|this) (?:image|artwork|picture|photo(?:graph)?|work|piece|drawing|sketch|painting|print|engraving|sculpture)(?: \w+)? (?:depicts|shows|displays|features|presents|portrays|is of|captures|illustrates) /i;

// ---------- The Met and Cleveland ----------

/**
 * The other museums' lists give a title and a kind but no description, so a work is kept only when its
 * title names one person. Angle, framing and sitter are filled in only where the title says so.
 */
const NAMED = /\b(?:self-?portrait|portrait|heads? of|head|bust|face|actor|courtesan|geisha|beauty|woman|man|lady|gentleman|warrior|samurai|poet|poetess|monk|priest|priestess|nun|abbot|emperor|empress|king|queen|prince|princess|sultan|raja|rao|rana|rawat|maharaja|maharana|shah|nawab|nobleman|noblewoman|dancer|musician|peasant|farmer|fisherman|scholar|official|dignitary|ruler|courtier|attendant|worshiper|mrs\.?|mr\.?|madame|monsieur|sir|saint|female|male|virgin|buddha|bodhisattva|luohan|arhat|guanyin|soldier|officer|philosopher|beggar|shepherdess|shepherd|seamstress|maid|servant|kabuki)\b/i;
const NOT_ONE_PERSON =
  /\b(?:and|two|three|four|five|six|seven|eight|nine|ten|group|family|scenes?|landscape|view|battle|couple|procession|adoration|annunciation|holy|assumption|coronation|nativity|marriage|miracle|triumph|virgin|madonna|christ|head ?(?:dress|rest|gear|band|piece)|headdress|box|vase|jar|jug|cup|bowl|dish|plate|bottle|ewer|coin|robe|textile|fragment|mirror|case|frame|lid|handle|fan|lamp|candlestick|clock|chair|table|tomb|stela|stele|relief|frieze|column|capital|sarcophagus|coffin|page|folio|leaf|album|book|title|frontispiece|poem|text|letter|manuscript|map|plan|house|palace|castle|temple|church|street|bridge|garden|room|horses?|horseback|equestrian|dogs?|cats?|lions?|elephants?|birds?|tigers?|bulls?|ox(?:en)?|deer|monkeys?|dragon|goat|camel|ram|cow|sheep|animal|mule|donkey|falcon|crane|hunting|hunts?|killing|kills|slay\w*|fight\w*|drunk\w*|brothel|lovers?|love|bath\w*|toilette?|seated nude|model|spring|sleep\w*|triptych|sheet of|studies|sketches|sketchbook|pietà|lamentation|entombment|judith|salome|holofernes|magdalene?|fetters|prison\w*|ghosts?|lynch\w*|assassin\w*|suicide|execution|after the|pair of|set of|series|amulet|seal|ring|pendant|figurine|weight|vessel|rhyton|oinochoe|lekythos|head of a (?:pin|mace)|spear|axe|sword|armor|armou?r|helmet|shield|medal|hand|foot|leg|arm|ear|nose|eye|harpoon|mace|scarab|netsuke|hacha|rock|shrine|panel|ostracon|tablet|minbar|hippopotamus|giraffe|hobby ?horse|disc|triumphal car|tales|jataka|foundation|cabin|women|men|actors|party|talking|play of|ballgame|shuihuzhuan|suikoden|mountain|waterfall|rejected geisha|parrot|snake|serpent|calligraphy|inscri\w*|store|shop|boats?|views?|statuette of a (?:dog|cat)|finial|capitals?|tile|mask|fox|procession|visits?|playing with|mother|gods?|brings?|brought|kings|princes|courtiers|musicians|dancers|saints|monks|peasants|soldiers|beggars|figures|portraits|heads|busts|others|companions?|attendants)\b/i;
const UNSUITABLE_TITLE =
  /\b(?:brothel|yakshi|apsara|shiva|kali|durga|parvati|krishna|ganesha|vishnu|goddess|maenad|kouros|aphrodite|athlete|diadoumenos|dying|crucif\w*|hermaph\w*|pan|eros|faun|slave|negr\w*|squaw|ethiopian|blackamoor|hottentot|gypsy|idiot|dwarf|hunchback|cripple|mad(?:man|woman)?|insane|prostitute|caricature|masks?|baby|babe|infanta?|dauphin|boy|girl|master of|age of|years old|aged? \d|shunga|erotic|amorous|torso|nude|naked|nu|nue|undress\w*|breast\w*|nursing|suckl\w*|eve|lucretia|cleopatra|susann\w*|diana|psyche|sabine|abduct\w*|rape|tattoo\w*|sumo|wrestl\w*|diver|awabi|abalone|bare\w*|seated male|standing male|cadaver|drown\w*|corpse|demon\w*|ferocious|temptation|descent|posthumous|thief|robber|drunk|hell|murder\w*|killer|captive|captured|prisoner|squatting|holding up her dress|smallpox|blind|beaten|leper|cage|posing|surasundari|celestial|ammaiyar|stocking|chess|scepter|district|antefix|altarpiece|cameo)\b/i;
const KINDS: Record<string, ArchiveRecord["m"]> = { painting: "painting", print: "print", drawing: "drawing", sculpture: "sculpture", photo: "photograph" };

type Listed = { id: string; src: string; t: string; a: string; d: string; y?: number; k: string; r?: string; big: string; w: number; h: number };

/** Keeps the same number for a Cleveland work however the list changes. */
function numberFor(accession: string): number {
  let n = 0x811c9dc5;
  for (const c of accession) n = Math.imul(n ^ c.charCodeAt(0), 0x01000193) >>> 0;
  return ID_SPACE.cma + (n % 7_900_000);
}

function titleGender(t: string): string {
  if (/\b(?:woman|lady|courtesan|geisha|beauty|queen|empress|princess|duchess|countess|mrs|madame|mademoiselle|miss|female|girl|nun|priestess|shepherdess|seamstress|maid|noblewoman|poetess)\b/i.test(t) && !/\bactor\b/i.test(t)) return "woman";
  return /\b(?:man|gentleman|king|emperor|prince|duke|count|baron|mr|sir|monsieur|male|monk|abbot|samurai|actor|sultan|shah|raja|maharaja|maharana|bearded|nobleman|fisherman|shepherd|priest|pope|bishop|luohan|arhat)\b/i.test(t) ? "man" : "";
}

function titleAngle(t: string): string {
  if (/\b(?:from behind|seen from the back|back view)\b/i.test(t)) return "lost-profile";
  if (/\bthree-quarter (?:view|profile)\b/i.test(t)) return "three-quarter";
  return /\bprofile\b/i.test(t) ? "profile" : "";
}

function otherMuseums(folder: string): ArchiveRecord[] {
  const listed = new Map<string, Listed>();
  for (const f of readdirSync(folder).filter((n) => /^bucket-.*\.json$/.test(n))) {
    const { items } = JSON.parse(readFileSync(join(folder, f), "utf8")) as { items?: Listed[] };
    for (const x of items ?? []) if (x.src === "met" || x.src === "cma") listed.set(x.id, x);
  }
  const out: ArchiveRecord[] = [];
  const seen = new Set<number>();
  for (const x of listed.values()) {
    const m = KINDS[x.k];
    const t = x.t.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
    if (!m || !NAMED.test(t) || t.length > 130 || /;/.test(t)) continue;
    if (UNSUITABLE.test(t) || YOUNG.test(t) || UNSUITABLE_TITLE.test(t) || NOT_ONE_PERSON.test(t)) continue;
    // Wide pictures are mostly scenes.
    if (x.w > 1.25 * x.h || x.h > 3 * x.w) continue;
    const c = x.src as "met" | "cma";
    const number = x.id.slice(4);
    const i = c === "met" ? ID_SPACE.met + Number(number) : numberFor(number);
    if (seen.has(i)) throw new Error(`Two works share the number ${i}: ${x.id}`);
    seen.add(i);
    const [, department, file] = /CRDImages\/([^/]+)\/original\/(.+)$/.exec(x.big) ?? [];
    if (c === "met" && !file) continue;
    const scale = 1600 / Math.max(x.w, x.h);
    const f = /\b(?:heads? of|head|bust|face)\b/i.test(t) ? "head-shoulders" : /\b(?:standing|walking|full[- ]length|statue|statuette)\b/i.test(t) ? "full-body" : "";
    const g = titleAngle(t);
    const likeness = /\bportrait\b/i.test(t);
    out.push({
      i, c, ...(c === "cma" ? { n0: number } : {}),
      u: c === "met" ? `met.${department}.${file}` : `cma.${number}`,
      w: Math.round(x.w * scale), h: Math.round(x.h * scale),
      t, a: x.a.slice(0, 120) || "Unknown artist", d: x.d.slice(0, 60), y: x.y ?? 0,
      m, k: "", g, f, s: titleGender(t), r: x.r ?? "",
      o: /\b(?:old|elderly|aged)\b/i.test(t) ? 1 : 0, n: 0, x: "",
      q: ({ painting: 40, drawing: 36, photograph: 26, sculpture: 24, print: 18, medal: 0 } as const)[m] + (f === "head-shoulders" ? 12 : 0) + (likeness ? 10 : 0) + (g ? 8 : 0),
    });
  }
  return out;
}

/** Where an artist's nation places the work. Unknown makers are left out. */
function regionOf(nation: string): string {
  if (/^(?:American|Canadian|Mexican)$/i.test(nation)) return "americas";
  if (/^(?:Japanese|Chinese)$/i.test(nation)) return "east-asia";
  return !nation || nation === "Other" ? "" : "europe";
}

async function main() {
  const nation = new Map<string, string>();
  for await (const r of rows("constituents.csv")) nation.set(r.constituentid, r.visualbrowsernationality.replace(/[^a-z]/gi, ""));
  const region = new Map<string, string>();
  for await (const r of rows("objects_constituents.csv")) if (r.roletype === "artist" && !region.get(r.objectid)) region.set(r.objectid, regionOf(nation.get(r.constituentid) ?? ""));

  const primary = new Map<string, Record<string, string>>();
  const alternate = new Map<string, Record<string, string>[]>();
  for await (const r of rows("published_images.csv")) {
    if (r.openaccess !== "1" || !r.depictstmsobjectid) continue;
    if (r.viewtype === "primary") primary.set(r.depictstmsobjectid, r);
    else alternate.set(r.depictstmsobjectid, [...(alternate.get(r.depictstmsobjectid) ?? []), r]);
  }

  const out: ArchiveRecord[] = [];
  const dropped: Record<string, number> = {};
  const drop = (why: string) => void (dropped[why] = (dropped[why] ?? 0) + 1);
  for await (const o of rows("objects.csv")) {
    const image = primary.get(o.objectid);
    const m = MEDIA[o.classification];
    if (!image || !m) continue;
    const full = image.assistivetext.replace(/\s+/g, " ").trim();
    const title = o.title.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
    const all = `${title}. ${full}`;
    if (full.length < 180) { drop("no useful description"); continue; }
    if (UNSUITABLE.test(all)) { drop("unsuitable subject"); continue; }
    if (YOUNG.test(all)) { drop("children"); continue; }
    if (m === "sculpture" && /\b(?:sphinx|lamps?|ewer|bell|inkwell|clock|door knocker|candlestick)\b/i.test(title)) { drop("an object, not a person"); continue; }
    if (LEFT_OUT.test(o.attribution)) { drop("artist left out"); continue; }
    if (!PERSON.test(full.slice(0, 260)) || CROWD.test(full)) { drop("not one person"); continue; }
    const f = shotOf(full, title);
    // Without a stated framing the person may be a speck in a landscape.
    if (!f || (f === "full-body" && /\b(?:landscape|view of)\b/i.test(title))) { drop("framing not stated"); continue; }
    if (f !== "head-shoulders" && !CLOTHED.test(full)) { drop("clothing not stated"); continue; }
    const g = angleOf(full);
    const w = Number(image.width);
    const h = Number(image.height);
    if (!w || !h || w / h > 2 || h / w > 3) { drop("odd shape"); continue; }
    const medal = m === "sculpture" && /\b(?:medal|medallion|coin|plaquette|relief|circular|cameo|plaque)\b/i.test(full);
    const id = Number(o.objectid);
    const x = shorten(full).replace(OPENING, "");
    const views = m === "sculpture" && !medal ? (alternate.get(o.objectid) ?? []).sort((a, b) => Number(a.sequence) - Number(b.sequence)).slice(0, 9) : [];
    const scale = 1600 / Math.max(w, h);
    out.push({
      i: id,
      u: image.uuid,
      w: Math.round(w * scale),
      h: Math.round(h * scale),
      t: title.slice(0, 160) || "Untitled",
      a: o.attribution.slice(0, 120) || "Unknown artist",
      d: o.displaydate.slice(0, 60),
      y: Number(o.beginyear) || 0,
      m: medal ? "medal" : m,
      k: o.medium.split("//")[0].slice(0, 100),
      g,
      f,
      s: genderOf(full, title),
      r: region.get(o.objectid) ?? "",
      o: /\b(?:elderly|aged|older|old (?:man|woman|person|lady)|wrinkl\w*)\b/i.test(all) ? 1 : 0,
      n: /\bhands?\b/i.test(full) && !/\bhands? (?:are |is )?(?:not|hidden|out of view)\b/i.test(full) ? 1 : 0,
      x: x.charAt(0).toUpperCase() + x.slice(1),
      ...(views.length ? { v: views.map((v) => [v.uuid, Math.round((Number(v.width) / Math.max(Number(v.width), Number(v.height))) * 1600), Math.round((Number(v.height) / Math.max(Number(v.width), Number(v.height))) * 1600)] as [string, number, number]) } : {}),
      // Best studies first: large heads in paint, chalk or photographs, with a stated angle.
      q:
        ({ painting: 40, drawing: 34, photograph: 30, sculpture: 26, print: 12, medal: 0 } as const)[medal ? "medal" : m] +
        (f === "head-shoulders" ? 14 : f === "half-body" ? 10 : 0) +
        (g ? 8 : 0) +
        (full.length > 600 ? 10 : 0) +
        (views.length > 2 ? 14 : 0),
    });
  }
  out.push(...otherMuseums(others));

  // A fixed shuffle on top of the score, so the first pages mix painters, centuries and materials.
  const order = (r: ArchiveRecord) => r.q + ((Math.imul(r.i, 0x9e3779b1) >>> 0) / 2 ** 32) * 46;
  out.sort((a, b) => order(b) - order(a));
  mkdirSync("data", { recursive: true });
  const json = JSON.stringify(out);
  writeFileSync("data/archive.json.gz", gzipSync(json, { level: 9 }));
  const tally = (key: (r: ArchiveRecord) => string) => out.reduce<Record<string, number>>((n, r) => ({ ...n, [key(r) || "(not stated)"]: (n[key(r) || "(not stated)"] ?? 0) + 1 }), {});
  console.log({ kept: out.length, dropped, megabytes: +(json.length / 1e6).toFixed(1), museum: tally((r) => r.c ?? "nga"), region: tally((r) => r.r), medium: tally((r) => r.m), angle: tally((r) => r.g), framing: tally((r) => r.f), sitter: tally((r) => r.s), older: out.filter((r) => r.o).length, hands: out.filter((r) => r.n).length, severalViews: out.filter((r) => (r.v?.length ?? 0) > 1).length });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
