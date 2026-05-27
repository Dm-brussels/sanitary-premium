"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { PROCESS } from "@/lib/data";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

export function Process() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 60%", "end 30%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="process" className="relative py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <Eyebrow tone="copper">Notre méthode</Eyebrow>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl tracking-[-0.02em] leading-[1.02] text-balance">
              Quatre étapes,{" "}
              <span className="italic text-[color:var(--color-accent-deep)]">
                aucune zone d&apos;ombre.
              </span>
            </h2>
            <p className="mt-6 text-lg text-[color:var(--color-ink)]/65 max-w-2xl text-balance">
              On vous montre tout, on chiffre devant vous, on n&apos;avance pas
              sans votre accord. La transparence n&apos;est pas une option,
              c&apos;est la méthode.
            </p>
          </div>
        </Reveal>

        <div ref={ref} className="relative mt-16 lg:mt-24">
          {/* Vertical line */}
          <div className="absolute left-6 lg:left-1/2 lg:-translate-x-1/2 top-0 bottom-0 w-px bg-[color:var(--color-line)]" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-6 lg:left-1/2 lg:-translate-x-1/2 top-0 w-px bg-[color:var(--color-accent)]"
          />

          <div className="grid gap-14 lg:gap-24">
            {PROCESS.map((step, i) => {
              const isLeft = i % 2 === 0;
              const content = (
                <Reveal
                  delay={0.1}
                  className={`pl-20 lg:pl-0 ${isLeft ? "lg:text-right lg:pr-16 lg:order-1" : "lg:pl-16 lg:order-2"}`}
                >
                  <h3 className="font-display text-2xl lg:text-4xl tracking-[-0.01em] leading-[1.05] text-balance">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[color:var(--color-ink)]/65 leading-relaxed text-lg text-balance">
                    {step.body}
                  </p>
                </Reveal>
              );
              const visual = (
                <Reveal
                  delay={0.2}
                  className={`pl-20 lg:pl-0 ${isLeft ? "lg:order-2" : "lg:order-1"}`}
                >
                  <div
                    className={`relative ${isLeft ? "lg:pl-16" : "lg:pr-16"}`}
                  >
                    <ProcessVisual index={i} />
                  </div>
                </Reveal>
              );
              return (
                <div
                  key={step.n}
                  className="relative grid lg:grid-cols-2 gap-6 lg:gap-16 items-center"
                >
                  {/* Step circle */}
                  <div className="absolute left-6 lg:left-1/2 -translate-x-1/2 z-10">
                    <Reveal>
                      <div className="h-12 w-12 rounded-full bg-[color:var(--color-paper)] ring-edge-strong flex items-center justify-center font-display text-lg text-[color:var(--color-accent-deep)] shadow-[var(--shadow-soft)]">
                        {step.n}
                      </div>
                    </Reveal>
                  </div>
                  {content}
                  {visual}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProcessVisual({ index }: { index: number }) {
  const visuals = [
    {
      bg: "from-[color:var(--color-accent-glow)] to-[color:var(--color-paper-2)]",
      content: (
        <div className="space-y-3">
          <div className="text-[10px] uppercase tracking-wider text-[color:var(--color-accent-deep)] font-semibold">
            Appel reçu
          </div>
          <div className="flex items-baseline gap-2">
            <div className="font-display text-5xl tracking-tight font-mono-num">
              00:38
            </div>
            <div className="text-sm text-[color:var(--color-ink)]/55">temps de réponse</div>
          </div>
          <div className="mt-4 space-y-2">
            {["Bonjour, j'ai une fuite sous l'évier…", "On envoie une équipe — votre code postal ?", "1050 — vous arrivez quand ?", "Sur place dans 30 minutes."].map((m, i) => (
              <div
                key={i}
                className={`text-xs px-3 py-2 rounded-2xl max-w-[80%] ${i % 2 === 0 ? "bg-white text-[color:var(--color-ink)] ml-auto" : "bg-[color:var(--color-ink)] text-white"}`}
              >
                {m}
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      bg: "from-[color:var(--color-paper-3)] to-[color:var(--color-paper-2)]",
      content: (
        <div className="space-y-4">
          <div className="text-[10px] uppercase tracking-wider text-[color:var(--color-accent-deep)] font-semibold">
            Camion d&apos;intervention
          </div>
          <div className="font-display text-3xl tracking-tight text-balance">
            340 références embarquées
          </div>
          <div className="grid grid-cols-3 gap-2">
            {["Cuivre Ø14", "Joint torique", "Mitigeur", "Détendeur", "Flexible", "Brides"].map((p) => (
              <div
                key={p}
                className="text-[11px] bg-white/80 rounded-lg px-2 py-1.5 text-center text-[color:var(--color-ink)]/70 ring-edge"
              >
                {p}
              </div>
            ))}
          </div>
          <div className="text-sm text-[color:var(--color-ink)]/55">
            Camion réapprovisionné chaque matin à 6h30.
          </div>
        </div>
      ),
    },
    {
      bg: "from-white to-[color:var(--color-paper-2)]",
      content: (
        <div className="space-y-3">
          <div className="text-[10px] uppercase tracking-wider text-[color:var(--color-accent-deep)] font-semibold">
            Devis transparent
          </div>
          <div className="space-y-2 mt-3">
            {[
              { l: "Diagnostic + déplacement", v: "59,00 €" },
              { l: "Joint silicone qualité pro", v: "12,00 €" },
              { l: "Main d'œuvre (45 min)", v: "67,50 €" },
            ].map((r) => (
              <div
                key={r.l}
                className="flex items-center justify-between py-2 border-b border-[color:var(--color-line)] text-sm"
              >
                <span className="text-[color:var(--color-ink)]/70">{r.l}</span>
                <span className="font-mono-num font-medium">{r.v}</span>
              </div>
            ))}
            <div className="flex items-center justify-between pt-2">
              <span className="text-sm font-medium">Total TVAC</span>
              <span className="font-display text-2xl">138,50 €</span>
            </div>
          </div>
          <div className="text-[11px] text-[color:var(--color-emerald)] font-medium">
            ✓ Validation client requise avant intervention
          </div>
        </div>
      ),
    },
    {
      bg: "from-[color:var(--color-emerald-soft)] to-[color:var(--color-paper-2)]",
      content: (
        <div className="space-y-3">
          <div className="text-[10px] uppercase tracking-wider text-[color:var(--color-accent-deep)] font-semibold">
            Travaux terminés
          </div>
          <div className="font-display text-3xl tracking-tight">
            Garantie 2 ans
          </div>
          <div className="text-sm text-[color:var(--color-ink)]/70 leading-relaxed">
            Document remis en main propre. Vous pouvez nous rappeler pour toute
            anomalie liée à l&apos;intervention.
          </div>
          <div className="flex items-center gap-3 mt-4 pt-4 border-t border-[color:var(--color-line)]">
            <div className="h-10 w-10 rounded-full bg-[color:var(--color-ink)] text-white inline-flex items-center justify-center font-display text-base">
              SC
            </div>
            <div>
              <div className="text-xs font-medium">Signé — Sanitary Comfort</div>
              <div className="text-[11px] text-[color:var(--color-ink)]/55">
                Référence #SC-2026-0481
              </div>
            </div>
          </div>
        </div>
      ),
    },
  ];

  const v = visuals[index] ?? visuals[0];

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.4 }}
      className={`rounded-3xl bg-gradient-to-br ${v.bg} p-6 lg:p-7 ring-edge shadow-[var(--shadow-soft)] aspect-[4/3]`}
    >
      {v.content}
    </motion.div>
  );
}
