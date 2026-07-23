"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site";

export function Location() {
  return (
    <section id="contact" className="relative bg-cream text-charcoal py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Visit Us"
          title="Find us on Mosque Road."
          arabic="زورونا"
          invert
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-5 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 flex flex-col gap-8"
          >
            <div>
              <p className="font-kufi text-[10px] tracking-[0.4em] uppercase text-maroon">
                Address
              </p>
              <p className="mt-3 font-display text-2xl leading-snug">
                Al Obediah Restaurant<br />
                Mosque Rd, Fraser Town<br />
                Bengaluru, Karnataka 560005
              </p>
            </div>

            <div>
              <p className="font-kufi text-[10px] tracking-[0.4em] uppercase text-maroon">
                Hours
              </p>
              {/* TODO: Confirm exact opening hours with client. */}
              <p className="mt-3 font-display text-xl">{site.hours}</p>
            </div>

            <div>
              <p className="font-kufi text-[10px] tracking-[0.4em] uppercase text-maroon">
                Reach Us
              </p>
              <div className="mt-3 space-y-2 text-lg">
                <a href={`tel:${site.phoneTel}`} className="block hover:text-maroon">
                  ☏ {site.phoneDisplay}
                </a>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener"
                  className="block hover:text-maroon"
                >
                  ✆ WhatsApp us
                </a>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button href={site.mapsDirections} target="_blank" rel="noopener" variant="primary">
                Get Directions
              </Button>
              <Button href={site.whatsapp} target="_blank" rel="noopener" variant="gold">
                Order on WhatsApp
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-henna/25 shadow-xl">
              <iframe
                title="Al Obediah on Google Maps"
                src={site.mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full"
              />
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
