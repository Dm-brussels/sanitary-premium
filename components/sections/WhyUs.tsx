"use client";

import Image from "next/image";
import {
  Clock,
  ReceiptText,
  Handshake,
  ShieldCheck,
  BadgeCheck,
  FileText,
} from "lucide-react";
import { REASONS } from "@/lib/data";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

const ICONS = {
  Clock,
  ReceiptText,
  Handshake,
  ShieldCheck,
  BadgeCheck,
  FileText,
} as const;

export function WhyUs() {
  return (
    <section className="relative py-20 lg:py-32 bg-[color:var(--color-paper-2)]/60">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-20 items-start">
          {/* Left sticky column */}
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <Eyebrow tone="copper">Pourquoi nous choisir</Eyebrow>
              <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-[56px] tracking-[-0.02em] leading-[1.02] text-balance">
                Le standard d&apos;une grande maison,{" "}
                <span className="italic text-[color:var(--color-accent-deep)]">
                  l&apos;agilité d&apos;une équipe locale.
                </span>
              </h2>
              <p className="mt-6 text-lg text-[color:var(--color-ink)]/65 leading-relaxed text-balance">
                On a passé 12 ans à enlever toutes les frictions que vous
                détestez chez un artisan : retard, prix flou, devis vague,
                travail bâclé. Voilà ce qu&apos;on garantit à la place.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8 relative aspect-[4/3] rounded-3xl overflow-hidden shadow-[var(--shadow-soft)]">
                <Image
                  src="https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=1200&q=80"
                  alt="Salle de bain premium installée par Sanitary Comfort"
                  fill
                  sizes="(max-width: 1024px) 100vw, 500px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--color-ink)]/40 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <div className="text-xs uppercase tracking-wider text-white/80 font-semibold">
                    Chantier livré · Uccle
                  </div>
                  <div className="text-white font-display text-xl mt-0.5">
                    Salle de bain · 6 jours
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right reasons list */}
          <div className="grid sm:grid-cols-2 gap-4">
            {REASONS.map((r, i) => {
              const Icon = ICONS[r.icon as keyof typeof ICONS];
              return (
                <Reveal key={r.title} delay={i * 0.08}>
                  <div className="group relative bg-[color:var(--color-paper)] rounded-3xl p-7 h-full ring-edge hover:shadow-[var(--shadow-elev)] hover:-translate-y-1 transition-all duration-500">
                    <div className="absolute top-7 right-7 text-[10px] uppercase tracking-wider text-[color:var(--color-ink)]/30 font-semibold">
                      0{i + 1}
                    </div>
                    <div className="h-12 w-12 rounded-2xl bg-[color:var(--color-paper-2)] inline-flex items-center justify-center mb-5 group-hover:bg-[color:var(--color-accent-glow)] transition-colors">
                      <Icon className="h-5 w-5 text-[color:var(--color-accent-deep)]" />
                    </div>
                    <h3 className="font-display text-xl tracking-tight leading-snug text-balance">
                      {r.title}
                    </h3>
                    <p className="mt-2 text-[color:var(--color-ink)]/65 leading-relaxed text-[15px]">
                      {r.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
