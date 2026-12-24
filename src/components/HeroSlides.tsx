"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { SafeImage } from "@/components/SafeImage";

type Picture = { src: string; alt: string; width: number; height: number; position: string };
export type HeroSlide = {
  slug: string;
  title: string;
  /** Where the picture comes from, in a few words. */
  credit: string;
  reference: Picture;
  /** A finished drawing or painting of the same reference. */
  study?: Picture & { medium: string };
  mix: { hex: string; pigments: string; grade: string };
};

const REFERENCE_MS = 2800;
const STUDY_MS = 4800;

const query = "(prefers-reduced-motion: reduce)";
const onMotion = (run: () => void) => {
  const mq = window.matchMedia(query);
  mq.addEventListener("change", run);
  return () => mq.removeEventListener("change", run);
};

/** References that turn into finished studies, one after another. Stands still for people who prefer less motion. */
export function HeroSlides({ slides }: { slides: HeroSlide[] }) {
  const calm = useSyncExternalStore(onMotion, () => window.matchMedia(query).matches, () => false);
  const [chosen, setChosen] = useState<boolean>();
  const playing = chosen ?? !calm;
  const [{ at, last, study }, setView] = useState({ at: 0, last: -1, study: false });
  /** Once the slides are on screen, the drawing and the next slide are fetched ahead of time. The first paint loads one picture. */
  const [ready, setReady] = useState(false);
  const [held, setHeld] = useState(false);
  const box = useRef<HTMLElement>(null);
  const touch = useRef<{ x: number; y: number }>(null);
  const slide = slides[at];

  const go = (to: number) => {
    const next = (to + slides.length) % slides.length;
    setView((v) => (next === v.at ? { ...v, study: false } : { at: next, last: v.at, study: false }));
  };
  const show = (on: boolean) => {
    setChosen(false);
    setView((v) => ({ ...v, study: on }));
  };

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      t = setTimeout(() => setReady(true), 600);
    }, { threshold: 0.2 });
    if (box.current) seen.observe(box.current);
    return () => {
      seen.disconnect();
      clearTimeout(t);
    };
  }, []);

  // Wait while the pointer or keyboard is on the slides, and while nobody can see them.
  useEffect(() => {
    if (!ready || !playing || held || slides.length < 2) return;
    const step = () => {
      const seen = box.current?.getBoundingClientRect();
      if (document.hidden || !seen || seen.bottom < 0 || seen.top > window.innerHeight * 0.8) return;
      const draw = Boolean(slides[at].study) && !study;
      const next = (at + 1) % slides.length;
      // On a slow connection, stay here until the picture has arrived.
      const image = box.current?.querySelector<HTMLImageElement>(draw ? `[data-slide="${slides[at].slug}"] .hero-study img` : `[data-slide="${slides[next].slug}"] img`);
      if (image && !image.complete) return;
      setView(draw ? { at, last, study: true } : { at: next, last: at, study: false });
    };
    const t = setInterval(step, study || !slides[at].study ? STUDY_MS : REFERENCE_MS);
    return () => clearInterval(t);
  }, [ready, playing, held, study, at, last, slides]);

  const wanted = (i: number) => i === at || i === last || (ready && i === (at + 1) % slides.length);
  return (
    <section
      ref={box}
      aria-roledescription="carousel"
      aria-label="References and the studies made from them"
      className="mx-auto w-full max-w-[500px]"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div
        className="relative aspect-[4/5] touch-pan-y overflow-hidden rounded-xl bg-stage shadow-2xl ring-1 ring-fg/10"
        onTouchStart={(e) => {
          touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }}
        onTouchEnd={(e) => {
          if (!touch.current) return;
          const x = e.changedTouches[0].clientX - touch.current.x;
          const y = e.changedTouches[0].clientY - touch.current.y;
          touch.current = null;
          if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.5) go(at + (x < 0 ? 1 : -1));
        }}
      >
        {slides.map((s, i) => {
          if (!wanted(i)) return null;
          const on = i === at;
          const drawn = on ? study : i === last;
          return (
            <div key={s.slug} aria-hidden={!on} className={`absolute inset-0 ${on ? "z-10 opacity-100 transition-opacity duration-700" : i === last ? "opacity-100" : "opacity-0"}`} data-slide={s.slug}>
              <SafeImage {...picture(s.reference)} {...(i === 0 ? { priority: true } : { loading: "eager" })} />
              {s.study && ready && (
                <div className="hero-study absolute inset-0" data-drawn={drawn || undefined} aria-hidden={!drawn}>
                  <SafeImage {...picture(s.study)} loading="eager" />
                </div>
              )}
              {s.study && ready && <span aria-hidden className="hero-edge absolute inset-y-0 w-0.5 bg-white/90" data-drawn={drawn || undefined} />}
            </div>
          );
        })}
        {slide.study && (
          <div className="absolute start-3 top-3 z-20 flex rounded-full bg-stage/85 p-1 text-xs font-semibold text-white">
            {[false, true].map((on) => (
              <button key={String(on)} type="button" aria-pressed={study === on} onClick={() => show(on)} className={`min-h-7 rounded-full px-3 transition pointer-coarse:min-h-10 ${study === on ? "bg-white text-black" : "hover:bg-white/15"}`}>
                {on ? slide.study!.medium : "Reference"}
              </button>
            ))}
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/80 to-transparent p-4 pt-16 text-white">
          <Link href={`/library/${slide.slug}`} className="font-display text-lg font-semibold hover:underline">
            {slide.title} →
          </Link>
          <p className="text-xs text-white/85">{slide.credit}</p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 sm:flex-nowrap">
        <p className="flex min-h-12 min-w-0 items-center gap-2 text-xs">
          <span className="h-8 w-8 shrink-0 rounded-lg ring-1 ring-fg/10" style={{ background: slide.mix.hex }} />
          <span>
            <span className="block font-semibold">{slide.mix.pigments}</span>
            <span className="block text-muted">A color from this picture · Pencil {slide.mix.grade}</span>
          </span>
        </p>
        {slides.length > 1 && (
          <div className="ms-auto flex shrink-0 items-center">
            <button type="button" className="btn-ghost w-10 px-0 pointer-coarse:w-11" aria-label="Previous picture" onClick={() => go(at - 1)}>
              <ChevronLeft className="h-5 w-5" />
            </button>
            <span className="min-w-10 text-center text-xs text-muted tabular-nums">
              <span className="sr-only">Picture </span>
              {at + 1} / {slides.length}
            </span>
            <button type="button" className="btn-ghost w-10 px-0 pointer-coarse:w-11" aria-label="Next picture" onClick={() => go(at + 1)}>
              <ChevronRight className="h-5 w-5" />
            </button>
            <button type="button" className="btn-ghost w-10 px-0 pointer-coarse:w-11" aria-label={playing ? "Pause slideshow" : "Play slideshow"} title={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => setChosen(!playing)}>
              {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
            </button>
          </div>
        )}
      </div>
      <p className="sr-only" aria-live={playing ? "off" : "polite"}>
        {slide.title}, {study && slide.study ? slide.study.medium : "reference"}
      </p>
    </section>
  );
}

function picture(p: Picture) {
  const { position, ...rest } = p;
  return { ...rest, sizes: "(max-width: 540px) 100vw, 500px", className: `absolute inset-0 h-full w-full object-cover ${position}` };
}
