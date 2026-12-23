/** Brand mark: a pencil over two washes. Colours follow the theme. */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <circle cx="22" cy="21" r="14" className="fill-brand" opacity="0.28" />
      <circle cx="17" cy="18" r="11" className="fill-ochre" opacity="0.24" />
      <path d="M9 31 L27 9 L31 12.5 L13 34 L8 35 Z" fill="currentColor" />
      <path d="M27 9 L31 12.5 L33 10 L29.5 6.8 Z" className="fill-brand-ink" />
      <path d="M8 35 L9 31 L13 34 Z" className="fill-canvas" />
    </svg>
  );
}

/** Decoration for empty states. */
export function EmptyMark() {
  return (
    <svg viewBox="0 0 120 60" className="mx-auto h-14 w-28 text-muted" aria-hidden>
      <ellipse cx="45" cy="32" rx="34" ry="20" className="fill-brand" opacity="0.22" />
      <ellipse cx="72" cy="28" rx="30" ry="18" className="fill-ochre" opacity="0.2" />
      <path d="M20 44 Q60 10 100 40" stroke="currentColor" strokeWidth="1.5" fill="none" strokeDasharray="3 4" />
    </svg>
  );
}
