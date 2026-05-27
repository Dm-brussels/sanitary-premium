"use client";

import Image from "next/image";
import { ArrowRight, MapPin, Clock } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { openQuote } from "@/components/quote/QuoteModal";

const CASES = [
  {
    title: "Salle de bain · Uccle",
    sub: "Démolition complète, douche italienne, faïence grand format.",
    image:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1400&q=80",
    tag: "Rénovation",
    duration: "6 jours",
    city: "Uccle",
  },
  {
    title: "Chaudière à condensation · Waterloo",
    sub: "Remplacement chaudière mazout par condensation gaz, mise en conformité Cerga.",
    image:
      "https://images.unsplash.com/photo-1581094271901-8022df4466f9?auto=format&fit=crop&w=1400&q=80",
    tag: "Chaudière",
    duration: "Demi-journée",
    city: "Waterloo",
  },
  {
    title: "Cuisine ouverte · Ixelles",
    sub: "Reprise complète de la plomberie, raccordement évier, lave-vaisselle.",
    image:
      "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1400&q=80",
    tag: "Plomberie",
    duration: "1 journée",
    city: "Ixelles",
  },
];

export function BeforeAfter() {
  return (
    <section className="relative py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-2xl">
              <Eyebrow tone="copper">Nos derniers chantiers</Eyebrow>
              <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl tracking-[-0.02em] leading-[1.02] text-balance">
                Du travail soigné,{" "}
                <span className="italic text-[color:var(--color-accent-deep)]">
                  livré dans les temps.
                </span>
              </h2>
            </div>
            <p className="text-[color:var(--color-ink)]/60 text-base max-w-sm">
              Trois chantiers récents. Tous documentés en photos, plan
              d&apos;exécution et facture détaillée.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid lg:grid-cols-3 gap-5">
          {CASES.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <CaseCard data={c} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3} className="mt-12 text-center">
          <button
            onClick={openQuote}
            className="inline-flex items-center gap-2 text-[color:var(--color-accent-deep)] font-medium hover:underline underline-offset-4"
          >
            Recevoir un devis pour un projet similaire
            <ArrowRight className="h-4 w-4" />
          </button>
        </Reveal>
      </div>
    </section>
  );
}

function CaseCard({ data }: { data: (typeof CASES)[number] }) {
  return (
    <div className="group bg-[color:var(--color-paper)] rounded-[28px] overflow-hidden ring-edge hover:shadow-[var(--shadow-elev)] hover:-translate-y-1 transition-all duration-500">
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={data.image}
          alt={data.title}
          fill
          sizes="(max-width: 1024px) 100vw, 500px"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--color-ink)]/55 via-transparent to-transparent" />

        <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-[color:var(--color-accent)] text-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider">
          {data.tag}
        </div>

        <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3 text-white">
          <div>
            <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-white/75 font-semibold">
              <MapPin className="h-3 w-3" />
              {data.city}
            </div>
            <div className="font-display text-xl tracking-tight mt-0.5">
              {data.title.split(" · ")[0]}
            </div>
          </div>
          <div className="rounded-full bg-white/15 backdrop-blur-md border border-white/20 px-3 py-1 inline-flex items-center gap-1.5 text-xs">
            <Clock className="h-3 w-3" />
            {data.duration}
          </div>
        </div>
      </div>

      <div className="p-6">
        <p className="text-[15px] text-[color:var(--color-ink)]/65 leading-relaxed">
          {data.sub}
        </p>
      </div>
    </div>
  );
}
