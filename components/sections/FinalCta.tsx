"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Phone, ArrowRight, Star } from "lucide-react";
import { BRAND } from "@/lib/data";
import { openQuote } from "@/components/quote/QuoteModal";

export function FinalCta() {
  return (
    <section className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="relative overflow-hidden rounded-[36px] bg-[color:var(--color-ink)] text-[color:var(--color-paper)] grain">
          <div
            aria-hidden
            className="absolute -top-32 -right-32 h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle_at_center,var(--color-accent)_0%,transparent_55%)] opacity-25"
          />

          <div className="relative grid lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-16 p-8 lg:p-16">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1.5 text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--color-accent-glow)] animate-pulse" />
                Disponible maintenant en Belgique
              </div>

              <h2 className="mt-6 font-display text-5xl sm:text-6xl lg:text-7xl tracking-[-0.025em] leading-[0.98] text-balance">
                Un problème ?
                <br />
                <span className="italic font-light text-[color:var(--color-accent-glow)]">
                  Une solution sous 60 minutes.
                </span>
              </h2>

              <p className="mt-6 text-lg text-white/70 max-w-xl leading-relaxed text-balance">
                Ne laissez pas une fuite, une chaudière fatiguée ou un WC bouché
                dégrader votre intérieur. Un appel, une équipe, un tarif clair.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={openQuote}
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-[color:var(--color-accent)] text-white px-8 py-5 text-base font-medium shadow-[var(--shadow-accent)] hover:bg-[color:var(--color-accent-deep)] transition-colors"
                >
                  Demander un devis gratuit
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </motion.button>
                <a
                  href={`tel:${BRAND.phoneRaw}`}
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 px-7 py-5 text-base font-medium transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span className="font-mono-num">{BRAND.phone}</span>
                </a>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-px overflow-hidden rounded-2xl bg-white/10 border border-white/10">
                {[
                  { v: "< 60 min", l: "Délai d'arrivée" },
                  { v: "4,9★", l: "4 800 avis" },
                  { v: "0€", l: "Devis & déplacement" },
                ].map((s) => (
                  <div
                    key={s.l}
                    className="bg-[color:var(--color-ink)] p-4 lg:p-5"
                  >
                    <div className="font-display text-2xl lg:text-3xl tracking-tight">
                      {s.v}
                    </div>
                    <div className="text-xs text-white/55 mt-1">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right team card */}
            <div className="hidden lg:flex flex-col justify-end">
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1565538810643-b5bdb714032a?auto=format&fit=crop&w=1200&q=80"
                  alt="Équipe Sanitary Comfort"
                  fill
                  sizes="500px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--color-ink)] via-[color:var(--color-ink)]/30 to-transparent" />
                <div className="absolute inset-x-5 bottom-5">
                  <div className="text-xs uppercase tracking-wider text-[color:var(--color-accent-glow)] font-semibold mb-1">
                    L&apos;équipe Sanitary Comfort
                  </div>
                  <div className="font-display text-2xl">
                    7 techniciens · 3 équipes mobiles
                  </div>
                  <div className="mt-3 flex items-center gap-2 text-sm text-white/70">
                    <Star className="h-3.5 w-3.5 fill-[color:var(--color-accent)] text-[color:var(--color-accent)]" />
                    Tous salariés, formés en interne
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
