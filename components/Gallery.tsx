"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

// TODO: Replace with the client's real interior + plating photography.
const photos = [
  "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1541014741259-de529411b96a?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1633945274309-2c16c9682ce9?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1621803533060-4f60eddedb52?auto=format&fit=crop&w=1400&q=80",
];

const spans = [
  "md:col-span-2 md:row-span-2",
  "",
  "",
  "md:row-span-2",
  "",
  "md:col-span-2",
  "",
  "",
];

export function Gallery() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="gallery" className="relative bg-charcoal py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Gallery"
          title="A room warmed by charcoal and gold."
          arabic="المعرض"
        />

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[200px] gap-3 md:gap-4">
          {photos.map((src, i) => (
            <motion.button
              key={src}
              type="button"
              onClick={() => setActive(src)}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
              className={`relative overflow-hidden rounded-sm border border-gold/10 group focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${spans[i] ?? ""}`}
            >
              <Image
                src={src}
                alt="Al Obediah ambience"
                fill
                sizes="(min-width:768px) 25vw, 50vw"
                className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-70 group-hover:opacity-40 transition-opacity" />
            </motion.button>
          ))}
        </div>
      </Container>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-charcoal/90 backdrop-blur-md p-6 md:p-16 flex items-center justify-center"
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-5xl aspect-[3/2]"
            >
              <Image
                src={active}
                alt="Enlarged view"
                fill
                sizes="90vw"
                className="object-contain rounded-sm"
              />
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label="Close"
                className="absolute -top-10 right-0 text-cream text-sm tracking-[0.3em] uppercase hover:text-gold"
              >
                Close ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
