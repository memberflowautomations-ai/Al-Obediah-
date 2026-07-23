import { clsx } from "@/lib/clsx";

/** Corner mandala / henna-style flourish. Position with rotation. */
export function OrnamentCorner({
  className,
  rotate = 0,
}: {
  className?: string;
  rotate?: number;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={clsx("pointer-events-none select-none", className)}
      style={{ transform: `rotate(${rotate}deg)` }}
      aria-hidden
    >
      <g fill="none" stroke="currentColor" strokeWidth="0.9" strokeLinecap="round">
        <path d="M2 2 L46 2 M2 2 L2 46" />
        <path d="M8 8 C 24 8, 40 16, 46 34" />
        <path d="M8 8 C 8 24, 16 40, 34 46" />
        <circle cx="14" cy="14" r="3" />
        <circle cx="24" cy="24" r="1.5" fill="currentColor" />
        <path d="M40 8 Q48 12 44 22" />
        <path d="M8 40 Q12 48 22 44" />
        <path d="M30 30 q6 -8 16 -6" />
        <path d="M30 30 q-8 6 -6 16" />
        <path d="M52 10 q4 4 0 12" />
        <path d="M10 52 q4 4 12 0" />
      </g>
    </svg>
  );
}

/** Horizontal divider flourish — line with a central medallion. */
export function OrnamentDivider({ className }: { className?: string }) {
  return (
    <div
      className={clsx(
        "flex items-center gap-3 text-gold/70",
        className
      )}
      aria-hidden
    >
      <span className="hairline-gold h-px flex-1" />
      <svg viewBox="0 0 40 20" className="h-4 w-10" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M0 10 L14 10" />
        <path d="M26 10 L40 10" />
        <circle cx="20" cy="10" r="4" />
        <circle cx="20" cy="10" r="1.5" fill="currentColor" />
        <path d="M14 10 q3 -5 6 0 q3 5 6 0" />
      </svg>
      <span className="hairline-gold h-px flex-1" />
    </div>
  );
}

/** Small dot indicating veg / non-veg / signature. */
export function DishTag({
  tag,
}: {
  tag?: "sign" | "veg" | "non-veg";
}) {
  if (!tag) return null;
  if (tag === "sign") {
    return (
      <span
        title="Signature"
        className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-gold text-[9px] font-bold text-gold"
        aria-label="Signature dish"
      >
        ★
      </span>
    );
  }
  const color = tag === "veg" ? "bg-emerald-500" : "bg-red-600";
  return (
    <span
      title={tag === "veg" ? "Vegetarian" : "Non-vegetarian"}
      aria-label={tag === "veg" ? "Vegetarian" : "Non-vegetarian"}
      className="inline-flex h-4 w-4 items-center justify-center rounded-sm border border-current"
      style={{ color: tag === "veg" ? "#10b981" : "#dc2626" }}
    >
      <span className={clsx("h-2 w-2 rounded-full", color)} />
    </span>
  );
}
