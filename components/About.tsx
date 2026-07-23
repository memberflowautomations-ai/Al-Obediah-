"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { OrnamentDivider } from "@/components/ui/Ornament";

// TODO: Replace with the client's own interior/chef photography.
const IMG_A =
  "https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1400&q=80";
const IMG_B =
  "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=900&q=80";

const stats = [
  { k: "Signature", v: "Mandi & Biryani" },
  { k: "Made", v: "Fresh Daily" },
  { k: "Service", v: "Dine-in · Takeaway" },
];

export function About() {
  return (
    <section id="about" className="relative bg-charcoal py-24 md:py-32">
      <Container>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20 items-center">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-gold/20">
              <Image
                src={IMG_A}
                alt="Warm dining atmosphere"
                fill
                sizes="(min-width:1024px) 40vw, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
            </div>
            <div className="absolute -right-4 -bottom-8 hidden md:block aspect-square w-52 overflow-hidden rounded-sm border border-gold/30 shadow-2xl">
              <Image
                src={IMG_B}
                alt="Freshly plated dish"
                fill
                sizes="200px"
                className="object-cover"
              />
            </div>
            <div className="absolute -left-4 -top-4 hidden md:block text-gold/40">
              <span className="font-display text-[120px] leading-none opacity-70">﷽</span>
            </div>
          </motion.div>

          {/* Copy */}
          <div>
            <SectionHeading
              eyebrow="Our Story"
              title="A grill house rooted in the spice road."
              arabic="مرحبا بكم"
              align="left"
            />

            <div className="mt-8 space-y-5 text-cream/80 leading-relaxed text-[15px] md:text-base max-w-xl">
              <p>
                Al Obediah began with a simple belief — that the perfume of
                Arabian charcoal, the patience of a slow-turning shawarma spit,
                and the ceremony of a shared mandi platter deserve a home in
                Bengaluru.
              </p>
              <p>
                Our kitchen blends recipes carried from Yemen, Jordan and the
                Gulf with the warm, layered spice of the Indian subcontinent.
                The result is a table that feels equally at home in Fraser Town
                and in a Sana&apos;a courtyard — generous, hand-cooked, and
                unhurried.
              </p>
            </div>

            <OrnamentDivider className="mt-10 max-w-md" />

            <dl className="mt-8 grid grid-cols-3 gap-4 max-w-md">
              {stats.map((s, i) => (
                <motion.div
                  key={s.k}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * i }}
                  className="border-l border-gold/40 pl-4"
                >
                  <dt className="font-kufi text-[10px] tracking-[0.25em] uppercase text-gold">
                    {s.k}
                  </dt>
                  <dd className="mt-1 font-display text-lg text-cream">
                    {s.v}
                  </dd>
                </motion.div>
              ))}
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}
