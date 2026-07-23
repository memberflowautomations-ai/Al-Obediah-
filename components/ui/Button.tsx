"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { clsx } from "@/lib/clsx";

type Variant = "primary" | "ghost" | "gold";

export function Button({
  href,
  onClick,
  children,
  variant = "primary",
  className,
  target,
  rel,
}: {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  target?: string;
  rel?: string;
}) {
  const base =
    "group relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wider uppercase transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal";

  const styles: Record<Variant, string> = {
    primary:
      "bg-maroon text-cream hover:bg-maroon-dark border border-maroon hover:border-gold/60",
    gold: "bg-gold text-charcoal hover:bg-gold-light border border-gold",
    ghost:
      "bg-transparent text-cream border border-cream/25 hover:border-gold hover:text-gold",
  };

  const inner = (
    <motion.span
      whileHover={{ y: -2 }}
      whileTap={{ y: 0, scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className={clsx(base, styles[variant], className)}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          boxShadow:
            variant === "primary"
              ? "0 8px 30px -8px rgba(201,162,39,0.5)"
              : variant === "gold"
                ? "0 8px 30px -8px rgba(201,162,39,0.8)"
                : "0 8px 30px -8px rgba(232,199,102,0.35)",
        }}
      />
    </motion.span>
  );

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className="inline-block">
        {inner}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className="inline-block">
      {inner}
    </button>
  );
}
