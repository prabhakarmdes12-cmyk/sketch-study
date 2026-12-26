import Link from "next/link";
import type { ReactNode } from "react";
import { Heart } from "lucide-react";
import type { RefRow } from "@/db/schema";
import { SafeImage } from "@/components/SafeImage";
import { EmptyMark } from "@/components/Logo";
import { ANGLES, DIFFICULTIES, LIGHTINGS, isAiCredit, labelFor } from "@/lib/taxonomy";
import { optionText } from "@/lib/taxonomy-hi";
import { studioWord } from "@/lib/studio-words";

export type CardRef = Pick<
  RefRow,
  "slug" | "title" | "src" | "width" | "height" | "angle" | "lighting" | "palette" | "source" | "difficulty" | "credit"
>;

export function RefImage({
  src,
  alt,
  width,
  height,
  sizes,
  className,
  priority,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <SafeImage
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes ?? "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"}
      className={className}
      priority={priority}
      unoptimized={src.startsWith("/api/")}
    />
  );
}

export function PaletteStrip({ colors, className = "" }: { colors: string[]; className?: string }) {
  if (!colors.length) return null;
  return (
    <div className={`flex h-1.5 overflow-hidden rounded-full ${className}`} aria-hidden>
      {colors.map((c, i) => (
        <span key={`${c}-${i}`} className="flex-1" style={{ background: c }} />
      ))}
    </div>
  );
}

export function RefCard({ r, favorite = false, lang = "en" }: { r: CardRef; favorite?: boolean; lang?: "en" | "hi" }) {
  const w = (key: Parameters<typeof studioWord>[0]) => studioWord(key, lang);
  const angleText = optionText("angle", r.angle ?? "", labelFor(ANGLES, r.angle), lang);
  const lightingText = optionText("lighting", r.lighting ?? "", labelFor(LIGHTINGS, r.lighting), lang);
  return (
    <Link href={`/library/${r.slug}`} className="group mb-6 block break-inside-avoid animate-in">
      <div className="relative overflow-hidden rounded-xl bg-surface-3 ring-1 ring-fg/5">
        <RefImage
          src={r.src}
          alt={r.source !== "archive" && r.angle && r.angle !== "multi" ? (lang === "hi" ? `${r.title}, ${angleText}` : `${r.title}, ${labelFor(ANGLES, r.angle).toLowerCase()} view`) : r.title}
          width={r.width}
          height={r.height}
          className="h-auto w-full transition duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/65 via-black/20 to-transparent p-3 opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
          <span className="text-xs font-semibold tracking-wide text-white">{w("openStudy")}</span>
          <span className="rounded-full bg-white/95 px-2 py-0.5 text-xs font-semibold text-stage">
            {optionText("difficulty", r.difficulty ?? "", labelFor(DIFFICULTIES, r.difficulty), lang)}
          </span>
        </div>
        {favorite && (
          <span className="absolute end-2 top-2 rounded-full bg-stage/85 p-1.5 shadow">
            <Heart className="h-3.5 w-3.5 fill-rose text-rose" />
          </span>
        )}
        {r.source !== "upload" && isAiCredit(r.credit) && (
          <span className="absolute start-2 top-2 rounded-full bg-stage/85 px-2 py-0.5 text-xs font-semibold text-white">{w("aiGenerated")}</span>
        )}
        {r.source === "upload" && (
          <span className="absolute start-2 top-2 rounded-full bg-stage/85 px-2 py-0.5 text-xs font-semibold text-white">
            {isAiCredit(r.credit) ? w("yourUploadAi") : w("yourUpload")}
          </span>
        )}
      </div>
      <PaletteStrip colors={r.palette} className="mt-2" />
      <h3 className="mt-2 font-display text-lg leading-snug text-fg group-hover:text-brand-ink">{r.title}</h3>
      <p className="text-xs text-muted">
        {r.source === "archive" ? r.credit.split(" · ")[0] : `${angleText} · ${lightingText}`}
      </p>
    </Link>
  );
}

export function PageHeader({
  eyebrow,
  title,
  children,
  actions,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="relative overflow-hidden border-b border-fg/10">
      <div className="wash -top-24 left-10 h-64 w-64 bg-brand/40" />
      <div className="wash -top-10 right-20 h-56 w-72 bg-ochre/30" />
      <div className="relative mx-auto flex max-w-shell flex-col gap-4 px-4 py-12 sm:px-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl min-w-0">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl">{title}</h1>
          {children && <div className="mt-3 text-muted">{children}</div>}
        </div>
        {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
      </div>
    </div>
  );
}

export function EmptyState({ title, children, as: Heading = "h3" }: { title: string; children?: ReactNode; as?: "h1" | "h2" | "h3" }) {
  return (
    <div className="card mx-auto max-w-xl p-8 sm:p-12 text-center">
      <EmptyMark />
      <Heading className="mt-4 font-display text-xl">{title}</Heading>
      {children && <div className="mt-2 text-sm text-muted">{children}</div>}
    </div>
  );
}
