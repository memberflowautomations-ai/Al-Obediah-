"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { OrnamentCorner } from "@/components/ui/Ornament";
import { site } from "@/lib/site";

// TODO: Replace this Unsplash placeholder with the client's own hero photography
// (e.g. a warm, dim ambient shot of the dining room or a hero mandi platter).
const HERO_IMG =
  "https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&w=2000&q=80";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate min-h-[100svh] w-full overflow-hidden"
    >
      {/* Background image with slow drift */}
      <div className="absolute inset-0 -z-20">
        <div className="relative h-full w-full animate-drift">
          <Image
            src={HERO_IMG}
            alt="Warm ambient interior of the restaurant"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* Overlays */}
      <div className="absolute inset-0 -z-10 bg-hero-radial" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-charcoal/40 via-charcoal/40 to-charcoal" />

      {/* Corner ornaments */}
      <OrnamentCorner className="absolute left-6 top-24 h-24 w-24 text-gold/50" />
      <OrnamentCorner
        className="absolute right-6 top-24 h-24 w-24 text-gold/50"
        rotate={90}
      />
      <OrnamentCorner
        className="absolute left-6 bottom-10 h-24 w-24 text-gold/40"
        rotate={-90}
      />
      <OrnamentCorner
        className="absolute right-6 bottom-10 h-24 w-24 text-gold/40"
        rotate={180}
      />

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col items-center justify-center px-6 py-32 text-center">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-kufi text-xs tracking-[0.5em] uppercase text-gold"
        >
          Fraser Town · Bengaluru
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          dir="rtl"
          className="mt-4 font-display text-2xl md:text-3xl text-gold-light"
        >
          العبيديه مطعم
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="mt-4 max-w-5xl font-display text-5xl leading-[1.05] md:text-7xl lg:text-[92px]"
        >
          A Taste of{" "}
          <span className="text-gold-shimmer italic">Arabia</span>
          <br className="hidden md:block" /> in the Heart of Bengaluru.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-cream/80"
        >
          Slow-cooked mandi, spit-roasted shawarma, biryani over charcoal, and
          kunafa laced with cream — an Arabian grill house where the spice road
          meets South India.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Button href="#menu" variant="gold">
            View the Menu
          </Button>
          <Button href={site.mapsDirections} target="_blank" rel="noopener" variant="ghost">
            Get Directions
          </Button>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gold/80"
        >
          <span className="text-[10px] tracking-[0.4em] uppercase">Scroll</span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="block h-6 w-px bg-gold/60"
          />
        </motion.div>
      </div>
    </section>
  );
}
