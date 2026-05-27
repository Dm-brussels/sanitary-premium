"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus, Minus, MessageCircle } from "lucide-react";
import { FAQ, BRAND } from "@/lib/data";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { openQuote } from "@/components/quote/QuoteModal";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-20 items-start">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <Eyebrow tone="copper">Questions fréquentes</Eyebrow>
              <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-[56px] tracking-[-0.02em] leading-[1.02] text-balance">
                Tout ce que vous voulez savoir,{" "}
                <span className="italic text-[color:var(--color-accent-deep)]">
                  sans appeler.
                </span>
              </h2>
              <p className="mt-6 text-lg text-[color:var(--color-ink)]/65 max-w-md leading-relaxed text-balance">
                Une question qui n&apos;y est pas ? Le plus simple reste un coup
                de fil. On répond en moins de 90 secondes.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href={`tel:${BRAND.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--color-ink)] text-[color:var(--color-paper)] px-5 py-3 text-sm font-medium hover:bg-[color:var(--color-accent)] transition-colors"
                >
                  Appeler {BRAND.phone}
                </a>
                <a
                  href={BRAND.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[color:var(--color-line-strong)] px-5 py-3 text-sm font-medium hover:bg-[color:var(--color-paper-2)] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </Reveal>
          </div>

          <div className="divide-y divide-[color:var(--color-line)] border-y border-[color:var(--color-line)]">
            {FAQ.map((item, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={item.q} delay={i * 0.05}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full text-left py-6 lg:py-7 flex items-start gap-6 group"
                    aria-expanded={isOpen}
                  >
                    <div className="flex-1">
                      <div className="font-display text-xl lg:text-2xl tracking-tight leading-snug pr-4">
                        {item.q}
                      </div>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{
                              duration: 0.4,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="overflow-hidden"
                          >
                            <p className="text-[color:var(--color-ink)]/70 mt-4 leading-relaxed max-w-2xl">
                              {item.a}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    <div className="h-10 w-10 shrink-0 rounded-full border border-[color:var(--color-line-strong)] flex items-center justify-center group-hover:border-[color:var(--color-accent)] group-hover:bg-[color:var(--color-accent-glow)] transition-colors">
                      {isOpen ? (
                        <Minus className="h-4 w-4" />
                      ) : (
                        <Plus className="h-4 w-4" />
                      )}
                    </div>
                  </button>
                </Reveal>
              );
            })}
            <div className="py-8">
              <button
                onClick={openQuote}
                className="text-[color:var(--color-accent-deep)] hover:underline underline-offset-4 font-medium"
              >
                Demander un devis personnalisé →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
