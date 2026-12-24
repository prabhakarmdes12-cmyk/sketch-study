import type { Lang } from "./i18n";

/**
 * Reads a page aloud with the device's own voice, and marks the words being read. The commands are named as in
 * Chiti Voice's web SDK (speak, pause, resume, stop). That engine makes no sound yet, so when it does, only
 * `say` below needs to change.
 */
export type ReaderState = {
  status: "off" | "playing" | "paused" | "unsupported" | "no-voice" | "failed";
  /** The heading being read, and how far through the page it is, from 0 to 1. */
  part: string;
  progress: number;
  voices: { id: string; name: string }[];
  voice: string;
  rate: number;
};

type Piece = { el: Element; text: string; part: number };

const BLOCKS = "h2,h3,p,li,dt,dd,tbody tr,figcaption,blockquote,[data-say]";
const LOCALE: Record<Lang, string> = { en: "en-IN", hi: "hi-IN" };

/** Turns symbols into words a voice can say. */
export function spoken(text: string, lang: Lang): string {
  const [rupees, times, by, minus, or, to] = lang === "hi" ? ["रुपये", "गुणा", "बाय", "घटाकर", "या", "से"] : ["rupees", "times", "by", "minus", "or", "to"];
  return text
    .replace(/[[\]_]+/g, " ")
    .replace(/\s*→\s*/g, ` ${to} `)
    .replace(/−\s*/g, `${minus} `)
    .replace(/(\d)\s*×\s*(\d+½|\d+ (?:inch|इंच))/g, `$1 ${by} $2`)
    .replace(/\s*×\s*/g, ` ${times} `)
    .replace(/(\d),(?=\d)/g, "$1")
    .replace(/₹\s*(\d[\d.]*\d|\d)((?: (?:lakh|crore|लाख|करोड़))?)/g, `$1$2 ${rupees}`)
    .replace(/₹\s*/g, `${rupees} `)
    .replace(/([\u0900-\u097f])\s*\/\s*(?=[\u0900-\u097f])/g, `$1 ${or} `)
    .replace(/\s*·\s*/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Short pieces: some browsers cut a voice off after about 15 seconds. */
export function sentences(text: string, max = 180): string[] {
  const out: string[] = [];
  for (const sentence of text.split(/(?<=[.!?।][”"’)]?)\s+/)) {
    let line = "";
    for (const bit of sentence.length > max ? sentence.split(/(?<=[,;:])\s+/) : [sentence]) {
      if (line && line.length + bit.length > max) {
        out.push(line);
        line = "";
      }
      line += (line ? " " : "") + bit;
    }
    if (line) out.push(line);
  }
  return out.filter((s) => /[\p{L}\p{N}]/u.test(s));
}

/** The text of a block without its buttons, keeping apart words that only the layout separates. */
function plain(el: Element, between: string): string {
  const bits: string[] = [];
  let last: Element | null = null;
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const text = walk.currentNode.textContent ?? "";
    const parent = walk.currentNode.parentElement;
    if (parent?.closest("button,[data-silent]")) continue;
    if (parent === last) bits[bits.length - 1] += text;
    else if (text.trim()) bits.push(text);
    else continue;
    last = parent;
  }
  return bits.reduce((all, bit) => all + (!all ? "" : /[.!?।:,]\s*$/.test(all) ? " " : between) + bit, "");
}

function words(el: Element): string {
  if (el.tagName === "FIGCAPTION") return plain(el, ". ");
  if (el.tagName === "LI") return plain(el, ", ");
  if (!(el instanceof HTMLTableRowElement)) return plain(el, "");
  // A row makes sense by ear only with its column names: "Medium: Pencil. About A4: ₹1,800."
  const head = [...(el.closest("table")?.querySelectorAll("thead th") ?? [])].map((h) => h.textContent ?? "");
  const cells = [...el.cells].map((c) => (c.textContent ?? "").trim());
  if (cells.length === 2) return cells.filter(Boolean).join(": ");
  return cells.flatMap((c, i) => (c ? [i && head[i] ? `${head[i]}: ${c}` : c] : [])).join(". ");
}

function collect(root: Element, lang: Lang): { pieces: Piece[]; parts: string[] } {
  const parts: string[] = [];
  const pieces: Piece[] = [];
  for (const el of root.querySelectorAll(BLOCKS)) {
    if (el.closest("[data-silent]") || el.parentElement?.closest(BLOCKS) || !el.getClientRects().length) continue;
    if (el.tagName === "H2" || !parts.length) parts.push((el.textContent ?? "").trim());
    for (const text of sentences(spoken(words(el), lang))) pieces.push({ el, text, part: parts.length - 1 });
  }
  return { pieces, parts };
}

/** The best voices first: the Indian accent, then the clearer kinds, then the device's own order. */
function voicesFor(lang: Lang): SpeechSynthesisVoice[] {
  const score = (v: SpeechSynthesisVoice) => (/[-_]IN$/i.test(v.lang) ? 4 : 0) + (/natural|neural|google|enhanced|premium/i.test(v.name) ? 2 : 0) + (v.default ? 1 : 0);
  return speechSynthesis
    .getVoices()
    .filter((v) => new RegExp(`^${lang}([-_]|$)`, "i").test(v.lang))
    .sort((a, b) => score(b) - score(a));
}

const RATE_KEY = "gw-listen-rate";
export const RATES = [0.75, 1, 1.25, 1.5];

function savedRate() {
  try {
    const rate = Number(localStorage.getItem(RATE_KEY));
    return RATES.includes(rate) ? rate : 1;
  } catch {
    return 1;
  }
}

export class Reader {
  state: ReaderState = { status: "off", part: "", progress: 0, voices: [], voice: "", rate: 1 };
  private pieces: Piece[] = [];
  private parts: string[] = [];
  private at = 0;
  /** Goes up with every command, so a late event from an earlier sentence is ignored. */
  private turn = 0;
  private timer?: ReturnType<typeof setTimeout>;
  private current?: SpeechSynthesisUtterance;
  private marked?: Element;
  private touched = 0;

  constructor(
    private lang: Lang,
    private onChange: (s: ReaderState) => void,
  ) {}

  private set(next: Partial<ReaderState>) {
    this.state = { ...this.state, ...next };
    this.onChange(this.state);
  }

  private onTouch = () => {
    this.touched = Date.now();
  };

  async start(root: Element) {
    if (!("speechSynthesis" in window)) return this.set({ status: "unsupported" });
    this.stop();
    const turn = this.turn;
    ({ pieces: this.pieces, parts: this.parts } = collect(root, this.lang));
    if (!speechSynthesis.getVoices().length) await this.voicesReady();
    if (turn !== this.turn) return;
    const found = voicesFor(this.lang);
    // An empty list can mean the browser hides it, so try anyway. A list without this language can't work.
    if (!found.length && speechSynthesis.getVoices().length) return this.set({ status: "no-voice" });
    const saved = savedRate();
    this.set({ voices: found.map((v) => ({ id: v.voiceURI, name: v.name })), voice: found.some((v) => v.voiceURI === this.state.voice) ? this.state.voice : (found[0]?.voiceURI ?? ""), rate: saved });
    window.addEventListener("wheel", this.onTouch, { passive: true });
    window.addEventListener("touchmove", this.onTouch, { passive: true });
    this.speak(0);
  }

  private voicesReady() {
    return new Promise<void>((done) => {
      const end = () => {
        clearTimeout(wait);
        speechSynthesis.removeEventListener("voiceschanged", end);
        done();
      };
      const wait = setTimeout(end, 1200);
      speechSynthesis.addEventListener("voiceschanged", end);
    });
  }

  private speak(at: number) {
    const turn = this.silence();
    const piece = this.pieces[at];
    if (!piece) return this.stop();
    this.at = at;
    this.mark(piece.el);
    this.set({ status: "playing", part: this.parts[piece.part], progress: at / this.pieces.length });
    this.say(piece.text, turn);
  }

  private say(text: string, turn: number) {
    const u = new SpeechSynthesisUtterance(text);
    const voice = voicesFor(this.lang).find((v) => v.voiceURI === this.state.voice);
    if (voice) u.voice = voice;
    u.lang = voice?.lang.replace("_", "-") ?? LOCALE[this.lang];
    u.rate = this.state.rate;
    const mine = (run: () => void) => () => {
      if (turn === this.turn) run();
    };
    const fail = mine(() => {
      this.quiet();
      this.set({ status: "failed" });
    });
    u.onstart = mine(() => clearTimeout(this.timer));
    u.onend = mine(() => this.speak(this.at + 1));
    u.onerror = fail;
    this.timer = setTimeout(fail, 6000);
    this.current = u; // Kept, or some browsers drop it and never report the end.
    speechSynthesis.speak(u);
  }

  /** Android can't pause a voice, so pausing stops it, and going on begins the same sentence again. */
  pause() {
    this.silence();
    this.set({ status: "paused" });
  }

  resume() {
    this.speak(this.at);
  }

  /** One heading back or on. Going back from the middle of a part returns to its start. */
  skip(by: 1 | -1) {
    const here = this.pieces[this.at].part;
    const startOf = (part: number) => this.pieces.findIndex((p) => p.part === part);
    const to = by > 0 ? here + 1 : this.at > startOf(here) + 1 ? here : Math.max(0, here - 1);
    const at = startOf(to);
    if (at >= 0) this.speak(at);
    else this.stop();
  }

  setRate(rate: number) {
    try {
      localStorage.setItem(RATE_KEY, String(rate));
    } catch {
      /* private browsing */
    }
    this.set({ rate });
    if (this.state.status === "playing") this.speak(this.at);
  }

  setVoice(voice: string) {
    this.set({ voice });
    if (this.state.status === "playing") this.speak(this.at);
  }

  stop() {
    this.quiet();
    if (this.state.status !== "off") this.set({ status: "off", progress: 0 });
  }

  /** Stops the sound and forgets the page. */
  private quiet() {
    this.silence();
    this.mark(undefined);
    window.removeEventListener("wheel", this.onTouch);
    window.removeEventListener("touchmove", this.onTouch);
  }

  private silence() {
    clearTimeout(this.timer);
    if (this.current) speechSynthesis.cancel();
    this.current = undefined;
    return ++this.turn;
  }

  private mark(el?: Element) {
    if (el === this.marked) return;
    this.marked?.removeAttribute("data-reading");
    this.marked = el;
    if (!el) return;
    el.setAttribute("data-reading", "");
    const box = el.getBoundingClientRect();
    // Follow the voice, but not while someone is scrolling by hand.
    if ((box.top < 80 || box.bottom > window.innerHeight - 140) && Date.now() - this.touched > 5000) {
      el.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
  }
}
