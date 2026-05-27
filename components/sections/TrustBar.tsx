"use client";

import {
  ShieldCheck,
  Star,
  BadgeCheck,
  Award,
  HardHat,
  Wrench,
  Flame,
  Building2,
} from "lucide-react";

const ITEMS = [
  { icon: ShieldCheck, label: "Cerga Gaz" },
  { icon: Award, label: "Chauffagiste agréé" },
  { icon: BadgeCheck, label: "RC Pro & Décennale" },
  { icon: Star, label: "4,9★ — 4 800 avis" },
  { icon: HardHat, label: "Constructiv membre" },
  { icon: Wrench, label: "12 ans d'expérience" },
  { icon: Flame, label: "Habilitation gaz" },
  { icon: Building2, label: "TVA 6% rénovation" },
];

export function TrustBar() {
  return (
    <section className="relative border-y border-[color:var(--color-line)] bg-[color:var(--color-paper-2)]/40 py-6">
      <div className="relative overflow-hidden no-scrollbar">
        <div className="flex w-max animate-marquee items-center gap-12 pl-12">
          {[...ITEMS, ...ITEMS].map((item, i) => (
            <div
              key={i}
              className="inline-flex shrink-0 items-center gap-2.5 text-[color:var(--color-ink)]/70"
            >
              <item.icon className="h-4 w-4 text-[color:var(--color-accent-deep)]" />
              <span className="text-sm font-medium tracking-tight">
                {item.label}
              </span>
              <span
                aria-hidden
                className="h-1 w-1 rounded-full bg-[color:var(--color-line-strong)] ml-12"
              />
            </div>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[color:var(--color-paper-2)] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[color:var(--color-paper-2)] to-transparent" />
      </div>
    </section>
  );
}
