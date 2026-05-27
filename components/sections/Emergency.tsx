"use client";

import { motion } from "motion/react";
import { Phone, AlertTriangle, MessageCircle, Zap } from "lucide-react";
import { BRAND } from "@/lib/data";
import { Eyebrow } from "@/components/ui/Eyebrow";

const SCENARIOS = [
  "Fuite d'eau active",
  "Plus de chauffage",
  "WC bouché complet",
  "Rupture canalisation",
  "Chaudière en panne",
  "Refoulement eaux usées",
  "Plus d'eau chaude",
  "Dégât des eaux",
];

export function Emergency() {
  return (
    <section className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="relative overflow-hidden rounded-[32px] bg-[color:var(--color-ink)] text-[color:var(--color-paper)] grain">
          {/* Decorative copper streaks */}
          <div
            aria-hidden
            className="absolute -top-32 -right-32 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle_at_center,var(--color-accent)_0%,transparent_60%)] opacity-30"
          />
          <div
            aria-hidden
            className="absolute -bottom-40 -left-40 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_at_center,var(--color-accent-deep)_0%,transparent_60%)] opacity-25"
          />

          <div className="relative grid lg:grid-cols-[1fr_0.85fr] gap-12 lg:gap-16 p-8 lg:p-16">
            <div>
              <Eyebrow tone="paper" className="text-white/80">
                Urgence 24/7
              </Eyebrow>
              <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl tracking-[-0.02em] leading-[1.02] text-balance">
                Une urgence&nbsp;?
                <br className="hidden sm:block" />{" "}
                <span className="italic font-light text-[color:var(--color-accent-glow)]">
                  Composez maintenant.
                </span>
              </h2>
              <p className="mt-6 text-lg text-white/70 max-w-xl leading-relaxed text-balance">
                Un conseiller décroche en moins de 90 secondes. Une équipe est
                en route depuis Bruxelles, Waterloo ou Wavre selon votre
                position. Tarif communiqué avant d&apos;arriver.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-3">
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href={`tel:${BRAND.phoneRaw}`}
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-[color:var(--color-accent)] text-white px-7 py-5 text-lg font-medium shadow-[var(--shadow-accent)] hover:bg-[color:var(--color-accent-deep)] transition-colors"
                >
                  <span className="relative">
                    <Phone className="h-5 w-5" />
                    <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-[color:var(--color-accent-glow)] animate-pulse" />
                  </span>
                  <span className="font-mono-num">{BRAND.phone}</span>
                </motion.a>
                <a
                  href={BRAND.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 px-6 py-5 text-base font-medium transition-colors"
                >
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp 7j/7
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/55">
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-[color:var(--color-accent-glow)]" />
                  Réponse en 90 secondes
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-4 w-4 text-[color:var(--color-accent-glow)]" />
                  3 équipes mobiles en permanence
                </div>
              </div>
            </div>

            {/* Right: scenarios card */}
            <div className="lg:pl-8 lg:border-l lg:border-white/10">
              <div className="text-[11px] uppercase tracking-[0.22em] text-white/50 font-semibold">
                Vous êtes peut-être dans l&apos;un de ces cas
              </div>
              <ul className="mt-5 grid grid-cols-2 gap-2.5">
                {SCENARIOS.map((s, i) => (
                  <motion.li
                    key={s}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.04, duration: 0.4 }}
                    className="bg-white/5 rounded-xl border border-white/10 px-3.5 py-3 text-sm hover:bg-white/10 hover:border-white/20 transition-colors"
                  >
                    {s}
                  </motion.li>
                ))}
              </ul>
              <div className="mt-6 rounded-2xl bg-[color:var(--color-accent)]/15 border border-[color:var(--color-accent)]/30 p-4">
                <div className="text-xs uppercase tracking-wider text-[color:var(--color-accent-glow)] font-semibold mb-1">
                  Bon à savoir
                </div>
                <div className="text-sm text-white/85 leading-relaxed">
                  Une intervention rapide divise par 5 le coût des dégâts
                  collatéraux. N&apos;attendez pas.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
