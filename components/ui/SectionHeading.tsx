"use client";

import { motion } from "framer-motion";
import { clsx } from "@/lib/clsx";

export function SectionHeading({
  eyebrow,
  title,
  arabic,
  align = "center",
  invert = false,
}: {
  eyebrow?: string;
  title: string;
  arabic?: string;
  align?: "left" | "center";
  invert?: boolean;
}) {
  return (
    <div
      className={clsx(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        align === "left" && "items-start text-left"
      )}
    >
      {eyebrow && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className={clsx(
            "font-kufi text-xs tracking-[0.35em] uppercase",
            invert ? "text-maroon" : "text-gold"
          )}
        >
          {eyebrow}
        </motion.p>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, delay: 0.05 }}
        className={clsx(
          "font-display text-4xl md:text-5xl lg:text-6xl leading-[1.05]",
          invert ? "text-charcoal" : "text-cream"
        )}
      >
        {title}
      </motion.h2>

      {arabic && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          dir="rtl"
          className={clsx(
            "font-display text-2xl md:text-3xl",
            invert ? "text-maroon" : "text-gold"
          )}
        >
          {arabic}
        </motion.p>
      )}

      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.25 }}
        className={clsx(
          "hairline-gold h-px w-24 origin-center mt-2",
          align === "left" && "origin-left"
        )}
      />
    </div>
  );
}
