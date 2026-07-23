"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DishTag } from "@/components/ui/Ornament";

// TODO: Swap these Unsplash placeholders for the client's real photography.
const dishes = [
  {
    name: "Begum Ki Chawal Mix",
    price: "1199",
    blurb:
      "Fluffy mandi rice heaped with mutton pepper, alfaham, fish alfaham, mayo and chutney.",
    img: "https://images.unsplash.com/photo-1633945274309-2c16c9682ce9?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Sultani Chawal Chicken",
    price: "270",
    blurb:
      "House masala rice with chicken chunks, egg, and a golden sunny-side-up.",
    img: "https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Kunafa with Nutella",
    price: "299",
    blurb:
      "Crisp golden shreds of pastry, molten cheese, and a river of Nutella.",
    img: "https://images.unsplash.com/photo-1621803533060-4f60eddedb52?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Al-Obediah Special Falooda",
    price: "200",
    blurb:
      "Rose, vermicelli, basil seed, ice cream — a chilled Arabian classic.",
    img: "https://images.unsplash.com/photo-1587736908093-d3ea41ec4f61?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Moru Moru Shawarma Roll",
    price: "220",
    blurb:
      "Our crackling shawarma wrap — smoky, layered, house-invented.",
    img: "https://images.unsplash.com/photo-1633321702518-7feccafb94d5?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Bun Buddy Chicken",
    price: "260",
    blurb:
      "Toasted buns, spiced chicken, our signature sauce — the crowd favourite.",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80",
  },
];

export function Signatures() {
  return (
    <section className="relative bg-cream text-charcoal py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Must Try"
          title="Signatures from the Al Obediah Kitchen"
          arabic="أطباق مميزة"
          invert
        />

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {dishes.map((d, i) => (
            <motion.article
              key={d.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col overflow-hidden rounded-sm border border-henna/20 bg-cream-dark/40 transition-shadow duration-300 hover:shadow-[0_25px_60px_-30px_rgba(122,23,18,0.5)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={d.img}
                  alt={d.name}
                  fill
                  sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent" />
                <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-charcoal/70 backdrop-blur px-3 py-1 text-[10px] tracking-[0.25em] uppercase text-gold-light">
                  <DishTag tag="sign" /> Signature
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl text-charcoal">{d.name}</h3>
                  <span className="font-display text-lg text-maroon">₹ {d.price}</span>
                </div>
                <p className="mt-3 text-[14px] leading-relaxed text-charcoal/70">
                  {d.blurb}
                </p>
                <a
                  href="#menu"
                  className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-maroon hover:text-charcoal transition-colors"
                >
                  See on Menu <span aria-hidden>→</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
}
