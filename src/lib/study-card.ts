"use client";

import { readPixels } from "@/components/client-bits";
import { kmeansPalette } from "./colors";
import { RUBRIC, type RubricKey } from "./rubric";

/** The public address printed on every card. Set by the site, never taken from the browser. */
const CARD_HOST = "sketch-study-one.vercel.app";

/**
 * A shareable study card, drawn on a canvas in the browser: the reference and the drawing side by side,
 * a colour palette, the self-critique scores, and a watermark. Nothing is uploaded.
 */
export type StudyCard = {
  title: string;
  referenceSrc: string;
  drawingSrc?: string;
  palette: string[];
  medium: string;
  studyType: string;
  durationSec: number;
  rubric: Partial<Record<RubricKey, number>>;
  date: Date;
};

const W = 1600;
const H = 1200;
const SCALE = 1.5; // 2400 × 1800 pixels: sharp enough for a phone or a print
const PAPER = "#faf8f3";
const PANEL = "#efebe2";
const INK = "#2b2926";
const MUTED = "#6b665e";
const BRAND = "#7a3e2c";

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("image"));
    img.src = src;
  });
}

function drawContain(ctx: CanvasRenderingContext2D, img: HTMLImageElement, x: number, y: number, w: number, h: number) {
  const s = Math.min(w / img.naturalWidth, h / img.naturalHeight);
  const dw = img.naturalWidth * s;
  const dh = img.naturalHeight * s;
  ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
}

function fitText(ctx: CanvasRenderingContext2D, text: string, max: number): string {
  if (ctx.measureText(text).width <= max) return text;
  let t = text;
  while (t.length > 1 && ctx.measureText(`${t}…`).width > max) t = t.slice(0, -1);
  return `${t}…`;
}

/** Up to six colours from the reference, for the palette row. Empty when the picture can't be read (e.g. it comes from another site). */
export async function paletteFrom(src: string, n = 6): Promise<string[]> {
  try {
    const px = await readPixels(src, 300);
    return kmeansPalette(px.data, n, 1);
  } catch {
    return [];
  }
}

export async function renderStudyCard(card: StudyCard): Promise<HTMLCanvasElement> {
  const canvas = document.createElement("canvas");
  canvas.width = W * SCALE;
  canvas.height = H * SCALE;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas");
  ctx.scale(SCALE, SCALE);
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, H);

  // Header
  ctx.fillStyle = INK;
  ctx.font = '600 46px Georgia, "Times New Roman", serif';
  ctx.fillText(fitText(ctx, card.title, W - 128), 64, 92);
  const when = new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric" }).format(card.date);
  const mins = Math.max(1, Math.round(card.durationSec / 60));
  ctx.fillStyle = MUTED;
  ctx.font = "26px system-ui, sans-serif";
  ctx.fillText(`${card.medium} · ${card.studyType} · ${mins} min · ${when}`, 64, 134);

  // Reference and drawing, side by side
  const top = 170;
  const pw = 700;
  const ph = 700;
  const panels: [number, string, string | undefined][] = [
    [64, "Reference", card.referenceSrc],
    [836, "My drawing", card.drawingSrc],
  ];
  for (const [x, label, src] of panels) {
    ctx.fillStyle = PANEL;
    ctx.fillRect(x, top, pw, ph);
    if (src) {
      try {
        drawContain(ctx, await loadImage(src), x + 12, top + 12, pw - 24, ph - 24);
      } catch {
        ctx.fillStyle = MUTED;
        ctx.font = "24px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("Picture unavailable", x + pw / 2, top + ph / 2);
        ctx.textAlign = "start";
      }
    } else {
      ctx.fillStyle = MUTED;
      ctx.font = "26px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("No drawing saved yet", x + pw / 2, top + ph / 2);
      ctx.textAlign = "start";
    }
    ctx.fillStyle = MUTED;
    ctx.font = "600 22px system-ui, sans-serif";
    ctx.fillText(label.toUpperCase(), x, top + ph + 38);
  }

  // Palette
  const rowY = 960;
  ctx.fillStyle = INK;
  ctx.font = "600 28px system-ui, sans-serif";
  ctx.fillText("Colour", 64, rowY);
  const swatches = card.palette.slice(0, 6);
  if (swatches.length === 0) {
    ctx.fillStyle = MUTED;
    ctx.font = "24px system-ui, sans-serif";
    ctx.fillText("No colour palette for this picture", 64, rowY + 60);
  }
  swatches.forEach((hex, i) => {
    const x = 64 + i * 118;
    ctx.fillStyle = hex;
    ctx.fillRect(x, rowY + 24, 100, 100);
    ctx.strokeStyle = "rgba(43,41,38,0.15)";
    ctx.lineWidth = 1;
    ctx.strokeRect(x, rowY + 24, 100, 100);
    ctx.fillStyle = MUTED;
    ctx.font = "20px ui-monospace, monospace";
    ctx.fillText(hex.toUpperCase(), x, rowY + 152);
  });

  // Self-critique scores
  const rx = 836;
  ctx.fillStyle = INK;
  ctx.font = "600 28px system-ui, sans-serif";
  ctx.fillText("Self-critique", rx, rowY);
  const scored = RUBRIC.filter((r) => card.rubric[r.key] !== undefined);
  if (scored.length === 0) {
    ctx.fillStyle = MUTED;
    ctx.font = "24px system-ui, sans-serif";
    ctx.fillText("No scores yet", rx, rowY + 60);
  }
  scored.slice(0, 5).forEach((r, i) => {
    const y = rowY + 44 + i * 40;
    const score = card.rubric[r.key] ?? 0;
    ctx.fillStyle = INK;
    ctx.font = "22px system-ui, sans-serif";
    ctx.fillText(fitText(ctx, r.label, 430), rx, y + 22);
    for (let k = 0; k < 5; k++) {
      ctx.fillStyle = k < score ? BRAND : "rgba(43,41,38,0.12)";
      ctx.fillRect(rx + 450 + k * 40, y + 6, 28, 22);
    }
  });

  // Watermark
  // The canonical site, not the page the visitor is on, so local and preview addresses never reach the card.
  const host = CARD_HOST;
  ctx.fillStyle = MUTED;
  ctx.font = "22px system-ui, sans-serif";
  ctx.textAlign = "right";
  ctx.fillText(host ? `Graphite & Wash · ${host}` : "Graphite & Wash", W - 64, H - 40);
  ctx.textAlign = "start";
  ctx.fillStyle = "rgba(43,41,38,0.12)";
  ctx.fillRect(64, H - 84, W - 128, 1);

  return canvas;
}

/** Renders the card and starts a PNG download. Throws when the canvas cannot be written out. */
export async function downloadStudyCard(card: StudyCard, filename: string): Promise<void> {
  const canvas = await renderStudyCard(card);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob((b) => resolve(b), "image/png"));
  if (!blob) throw new Error("export");
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
