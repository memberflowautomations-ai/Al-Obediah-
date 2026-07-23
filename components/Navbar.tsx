"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Wordmark } from "@/components/Wordmark";
import { nav, site } from "@/lib/site";
import { clsx } from "@/lib/clsx";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-charcoal/85 backdrop-blur-md border-b border-gold/15"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <Wordmark compact={scrolled} />

        <nav className="hidden md:flex items-center gap-8">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="group relative text-sm uppercase tracking-[0.25em] text-cream/85 hover:text-gold transition-colors"
            >
              {n.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Button href={site.whatsapp} target="_blank" rel="noopener" variant="gold">
            Order · Reserve
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden text-cream p-2 -mr-2"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          <span className="sr-only">Menu</span>
          <div className="relative h-4 w-6">
            <span
              className={clsx(
                "absolute left-0 h-px w-6 bg-current transition-transform duration-300",
                open ? "top-1/2 rotate-45" : "top-0"
              )}
            />
            <span
              className={clsx(
                "absolute left-0 h-px w-6 bg-current transition-opacity duration-300",
                open ? "opacity-0" : "top-1/2 opacity-100"
              )}
            />
            <span
              className={clsx(
                "absolute left-0 h-px w-6 bg-current transition-transform duration-300",
                open ? "top-1/2 -rotate-45" : "bottom-0"
              )}
            />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden bg-charcoal/95 border-t border-gold/15"
          >
            <div className="flex flex-col gap-4 px-6 py-6">
              {nav.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-2xl text-cream hover:text-gold"
                >
                  {n.label}
                </a>
              ))}
              <div className="pt-2">
                <Button href={site.whatsapp} target="_blank" rel="noopener" variant="gold">
                  Order · Reserve
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
