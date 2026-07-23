"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DishTag, OrnamentDivider } from "@/components/ui/Ornament";
import { menuCategories, type MenuItem } from "@/lib/menu-data";
import { clsx } from "@/lib/clsx";

type Filter = "all" | "veg" | "non-veg" | "sign";

const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "sign", label: "Signature" },
  { id: "veg", label: "Vegetarian" },
  { id: "non-veg", label: "Non-Veg" },
];

function passesFilter(item: MenuItem, f: Filter): boolean {
  if (f === "all") return true;
  return item.tag === f;
}

export function MenuSection() {
  const [activeCat, setActiveCat] = useState<string>(menuCategories[0].id);
  const [filter, setFilter] = useState<Filter>("all");

  const category = useMemo(
    () => menuCategories.find((c) => c.id === activeCat)!,
    [activeCat]
  );

  const filteredSubgroups = useMemo(
    () =>
      category.subgroups
        .map((sg) => ({
          ...sg,
          items: sg.items.filter((i) => passesFilter(i, filter)),
        }))
        .filter((sg) => sg.items.length > 0),
    [category, filter]
  );

  return (
    <section
      id="menu"
      className="relative bg-cream text-charcoal py-24 md:py-32 overflow-hidden"
    >
      {/* Parchment/menu grain overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, #5C3A21 0.5px, transparent 0.6px), radial-gradient(circle at 80% 60%, #5C3A21 0.5px, transparent 0.6px)",
          backgroundSize: "24px 24px, 32px 32px",
        }}
      />

      <Container>
        <SectionHeading
          eyebrow="The Menu"
          title="Everything at Al Obediah."
          arabic="قائمة الطعام"
          invert
        />

        {/* Category tabs */}
        <div className="mt-14 relative">
          <div className="no-scrollbar flex gap-2 overflow-x-auto pb-3 -mx-5 px-5 md:mx-0 md:px-0 md:flex-wrap md:justify-center">
            {menuCategories.map((c) => {
              const active = c.id === activeCat;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveCat(c.id)}
                  className={clsx(
                    "relative shrink-0 rounded-full px-5 py-2.5 text-[11px] md:text-xs uppercase tracking-[0.25em] transition-colors border",
                    active
                      ? "bg-charcoal text-cream border-charcoal"
                      : "bg-transparent text-charcoal/70 border-henna/30 hover:border-maroon hover:text-maroon"
                  )}
                >
                  {c.title}
                  {active && (
                    <motion.span
                      layoutId="cat-underline"
                      className="absolute inset-0 -z-10 rounded-full bg-charcoal"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Filter chips */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <span className="mr-2 text-[10px] tracking-[0.35em] uppercase text-charcoal/50">
              Filter
            </span>
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={clsx(
                  "rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.3em] transition-colors",
                  filter === f.id
                    ? "border-maroon bg-maroon text-cream"
                    : "border-henna/25 text-charcoal/60 hover:border-maroon hover:text-maroon"
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu content */}
        <div className="mt-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCat + filter}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45 }}
            >
              {/* Category header */}
              <div className="text-center mb-10">
                {category.eyebrow && (
                  <p className="font-kufi text-[10px] tracking-[0.5em] uppercase text-maroon">
                    {category.eyebrow}
                  </p>
                )}
                <h3 className="mt-3 font-display text-3xl md:text-4xl">
                  {category.title}
                </h3>
                <OrnamentDivider className="mt-6 max-w-sm mx-auto text-maroon/60" />
              </div>

              {filteredSubgroups.length === 0 ? (
                <p className="text-center text-charcoal/60 py-16">
                  Nothing matches this filter in{" "}
                  <span className="italic">{category.title}</span>.
                </p>
              ) : (
                <div className="mx-auto max-w-4xl space-y-14">
                  {filteredSubgroups.map((sg, gi) => (
                    <div key={gi}>
                      {sg.title && (
                        <div className="flex items-center gap-4 mb-6">
                          <span className="h-px flex-1 bg-henna/30" />
                          <h4 className="font-display text-xl md:text-2xl text-maroon">
                            {sg.title}
                          </h4>
                          <span className="h-px flex-1 bg-henna/30" />
                        </div>
                      )}

                      <ul className="grid gap-x-12 gap-y-6 md:grid-cols-2">
                        {sg.items.map((item, i) => (
                          <motion.li
                            key={item.name}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.35,
                              delay: Math.min(i * 0.03, 0.4),
                            }}
                            className="group"
                          >
                            <div className="flex items-baseline gap-3">
                              <DishTag tag={item.tag} />
                              <h5 className="font-display text-lg md:text-xl text-charcoal group-hover:text-maroon transition-colors">
                                {item.name}
                              </h5>
                              <span
                                className="flex-1 self-end mb-1.5 border-b border-dotted border-henna/40"
                                aria-hidden
                              />
                              <span className="font-display text-lg text-maroon whitespace-nowrap">
                                ₹ {item.price}
                              </span>
                            </div>
                            {item.description && (
                              <p className="mt-1 pl-7 text-[13px] leading-relaxed text-charcoal/65 max-w-md">
                                {item.description}
                              </p>
                            )}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <p className="mt-16 text-center text-[11px] tracking-[0.35em] uppercase text-charcoal/50">
            All prices are GST Exclusive
          </p>
        </div>
      </Container>
    </section>
  );
}
