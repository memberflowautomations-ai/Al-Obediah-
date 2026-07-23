import { Container } from "@/components/ui/Container";
import { OrnamentDivider } from "@/components/ui/Ornament";
import { Wordmark } from "@/components/Wordmark";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative bg-charcoal border-t border-gold/15 pt-16 pb-8">
      <Container>
        <div className="grid gap-10 lg:grid-cols-4">
          <div className="lg:col-span-2 max-w-md">
            <Wordmark />
            <p className="mt-6 text-sm leading-relaxed text-cream/70">
              {site.tagline}. Arabian mandi, shawarma from the spit, biryani
              over charcoal, and kunafa — served with the warmth of Fraser
              Town.
            </p>
          </div>

          <div>
            <p className="font-kufi text-[10px] tracking-[0.4em] uppercase text-gold">
              Explore
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="text-cream/80 hover:text-gold transition-colors"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-kufi text-[10px] tracking-[0.4em] uppercase text-gold">
              Contact
            </p>
            <ul className="mt-4 space-y-2 text-sm text-cream/80">
              <li>{site.address}</li>
              <li>
                <a href={`tel:${site.phoneTel}`} className="hover:text-gold">
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener"
                  className="hover:text-gold"
                >
                  WhatsApp
                </a>
              </li>
              <li>{site.hours}</li>
            </ul>
          </div>
        </div>

        <OrnamentDivider className="mt-12" />

        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] tracking-[0.25em] uppercase text-cream/50">
          <p>© {new Date().getFullYear()} Al Obediah Restaurant · All rights reserved.</p>
          <p dir="rtl" className="font-display text-gold text-sm tracking-normal">
            صنع بحب في بنغالورو
          </p>
        </div>
      </Container>
    </footer>
  );
}
