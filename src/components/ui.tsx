import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Heart } from "lucide-react";
import type { RefRow } from "@/db/schema";
import { ANGLES, DIFFICULTIES, LIGHTINGS, labelFor } from "@/lib/taxonomy";

export type CardRef = Pick<
  RefRow,
  "slug" | "title" | "src" | "width" | "height" | "angle" | "lighting" | "palette" | "source" | "difficulty"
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
    <Image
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

export function RefCard({ r, favorite = false }: { r: CardRef; favorite?: boolean }) {
  return (
    <Link href={`/library/${r.slug}`} className="group mb-6 block break-inside-avoid animate-in">
      <div className="relative overflow-hidden rounded-2xl bg-paper-3 ring-1 ring-ink/5">
        <RefImage
          src={r.src}
          alt={r.title}
          width={r.width}
          height={r.height}
          className="h-auto w-full transition duration-700 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/65 via-black/20 to-transparent p-3 opacity-0 transition duration-300 group-hover:opacity-100">
          <span className="text-xs font-semibold tracking-wide text-white">Open study →</span>
          <span className="rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-semibold text-ink">
            {labelFor(DIFFICULTIES, r.difficulty)}
          </span>
        </div>
        {favorite && (
          <span className="absolute top-2 right-2 rounded-full bg-white/90 p-1.5 shadow">
            <Heart className="h-3.5 w-3.5 fill-rose text-rose" />
          </span>
        )}
        {r.source === "upload" && (
          <span className="absolute top-2 left-2 rounded-full bg-ink/80 px-2 py-0.5 text-[10px] font-semibold text-paper">
            Your upload
          </span>
        )}
      </div>
      <PaletteStrip colors={r.palette} className="mt-2" />
      <h3 className="mt-2 font-display text-[17px] leading-snug text-ink group-hover:text-sienna-dark">{r.title}</h3>
      <p className="text-xs text-graphite">
        {labelFor(ANGLES, r.angle)} · {labelFor(LIGHTINGS, r.lighting)}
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
    <div className="relative overflow-hidden border-b border-ink/10">
      <div className="wash -top-24 left-10 h-64 w-64 bg-sienna/40" />
      <div className="wash -top-10 right-20 h-56 w-72 bg-ultramarine/30" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-4 px-4 py-10 sm:px-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
          {children && <div className="mt-3 text-graphite">{children}</div>}
        </div>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </div>
    </div>
  );
}

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="card mx-auto max-w-xl p-10 text-center">
      <svg viewBox="0 0 120 60" className="mx-auto h-14 w-28" aria-hidden>
        <ellipse cx="45" cy="32" rx="34" ry="20" fill="#a0522d" opacity="0.18" />
        <ellipse cx="72" cy="28" rx="30" ry="18" fill="#34488f" opacity="0.15" />
        <path d="M20 44 Q60 10 100 40" stroke="#23201c" strokeWidth="1.5" fill="none" strokeDasharray="3 4" />
      </svg>
      <h3 className="mt-3 font-display text-xl">{title}</h3>
      {children && <div className="mt-2 text-sm text-graphite">{children}</div>}
    </div>
  );
}
