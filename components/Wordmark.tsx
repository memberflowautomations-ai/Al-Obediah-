import { clsx } from "@/lib/clsx";

export function Wordmark({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <a href="#home" className={clsx("group flex items-center gap-3", className)} aria-label="Al Obediah — home">
      <div
        aria-hidden
        className="grid h-10 w-10 place-items-center rounded-full border border-gold/60 text-gold transition-colors group-hover:border-gold group-hover:bg-gold/10"
      >
        <span className="font-display text-xl leading-none">A</span>
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={clsx(
            "font-display text-cream tracking-wide",
            compact ? "text-lg" : "text-xl md:text-2xl"
          )}
        >
          Al Obediah
        </span>
        <span dir="rtl" className="font-display text-gold text-xs md:text-sm">
          العبيديه
        </span>
      </div>
    </a>
  );
}
