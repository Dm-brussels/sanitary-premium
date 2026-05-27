"use client";

import {
  ShieldCheck,
  FileText,
  ReceiptText,
  Handshake,
  BadgeCheck,
} from "lucide-react";
import { GUARANTEES, CERTIFICATIONS } from "@/lib/data";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

const ICONS = {
  ShieldCheck,
  FileText,
  ReceiptText,
  Handshake,
} as const;

export function Guarantees() {
  return (
    <section className="relative py-20 lg:py-32 bg-[color:var(--color-paper-2)]/60">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <Eyebrow tone="copper">Garanties & certifications</Eyebrow>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl tracking-[-0.02em] leading-[1.02] text-balance">
              On signe.{" "}
              <span className="italic text-[color:var(--color-accent-deep)]">
                Et on tient.
              </span>
            </h2>
            <p className="mt-6 text-lg text-[color:var(--color-ink)]/65 max-w-2xl text-balance">
              Tous nos engagements sont contractuels, écrits sur le bon de
              commande remis à la fin de l&apos;intervention.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {GUARANTEES.map((g, i) => {
            const Icon = ICONS[g.icon as keyof typeof ICONS];
            return (
              <Reveal key={g.title} delay={i * 0.08}>
                <div className="bg-[color:var(--color-paper)] rounded-3xl p-7 h-full ring-edge hover:shadow-[var(--shadow-soft)] transition-all duration-300">
                  <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-[color:var(--color-accent-glow)] to-[color:var(--color-accent-light)] inline-flex items-center justify-center mb-5 shadow-[inset_0_-2px_0_rgba(0,0,0,0.06)]">
                    <Icon className="h-5 w-5 text-[color:var(--color-accent-deep)]" />
                  </div>
                  <h3 className="font-display text-xl tracking-tight leading-snug">
                    {g.title}
                  </h3>
                  <p className="mt-2 text-[color:var(--color-ink)]/65 leading-relaxed text-[15px]">
                    {g.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Certifications row */}
        <Reveal delay={0.2}>
          <div className="mt-12 rounded-3xl bg-[color:var(--color-paper)] ring-edge p-7 lg:p-9">
            <div className="flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10">
              <div className="lg:w-1/3">
                <div className="inline-flex items-center gap-2 mb-2">
                  <BadgeCheck className="h-4 w-4 text-[color:var(--color-emerald)]" />
                  <span className="text-xs uppercase tracking-wider font-semibold text-[color:var(--color-ink)]/70">
                    Habilitations officielles
                  </span>
                </div>
                <p className="text-sm text-[color:var(--color-ink)]/60 leading-relaxed">
                  Toutes nos certifications sont vérifiables sur les registres
                  publics belges.
                </p>
              </div>
              <div className="flex-1 flex flex-wrap gap-2.5">
                {CERTIFICATIONS.map((c) => (
                  <span
                    key={c}
                    className="inline-flex items-center gap-2 rounded-xl bg-[color:var(--color-paper-2)] border border-[color:var(--color-line)] px-4 py-2.5 text-sm font-medium"
                  >
                    <BadgeCheck className="h-3.5 w-3.5 text-[color:var(--color-accent-deep)]" />
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
