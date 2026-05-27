"use client";

import Image from "next/image";
import { motion } from "motion/react";
import {
  Droplet,
  Flame,
  Bath,
  Waves,
  Filter,
  Wrench,
  ArrowUpRight,
} from "lucide-react";
import { SERVICES } from "@/lib/data";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { openQuote } from "@/components/quote/QuoteModal";
import { cn } from "@/lib/cn";

const ICONS = {
  Droplet,
  Flame,
  Bath,
  Waves,
  Filter,
  Wrench,
} as const;

export function Services() {
  return (
    <section id="services" className="relative py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="max-w-3xl">
            <Eyebrow tone="copper">Nos services</Eyebrow>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl tracking-[-0.02em] leading-[1.02] text-balance">
              Un savoir-faire complet, <br className="hidden sm:block" />
              <span className="italic text-[color:var(--color-ink-mute)]">
                de la fuite d&apos;urgence à la rénovation totale.
              </span>
            </h2>
            <p className="mt-6 text-lg text-[color:var(--color-ink)]/65 max-w-2xl text-balance">
              Une équipe, six métiers, un seul standard d&apos;exigence. Tous
              nos techniciens sont salariés, formés en interne et certifiés gaz.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 lg:mt-20 grid grid-cols-12 gap-5">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon as keyof typeof ICONS];
            const SPANS = [
              "col-span-12 lg:col-span-7",
              "col-span-12 lg:col-span-5",
              "col-span-12 lg:col-span-5",
              "col-span-12 lg:col-span-7",
              "col-span-12 lg:col-span-6",
              "col-span-12 lg:col-span-6",
            ];
            const isLarge = i === 0 || i === 3;
            return (
              <Reveal
                key={s.id}
                delay={i * 0.06}
                className={SPANS[i] ?? "col-span-12 lg:col-span-4"}
              >
                <ServiceCard
                  service={s}
                  Icon={Icon}
                  variant={isLarge ? "feature" : "default"}
                />
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <p className="text-[color:var(--color-ink)]/55 text-sm max-w-md">
            Vous ne trouvez pas votre besoin ? On intervient sur 95% des
            problèmes liés à l&apos;eau et au chauffage.
          </p>
          <button
            type="button"
            onClick={openQuote}
            className="group inline-flex items-center gap-2 rounded-full bg-[color:var(--color-ink)] text-[color:var(--color-paper)] px-6 py-3.5 text-sm font-medium hover:bg-[color:var(--color-accent)] transition-all"
          >
            Décrire mon besoin
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </Reveal>
      </div>
    </section>
  );
}

type ServiceCardProps = {
  service: (typeof SERVICES)[number];
  Icon: typeof Droplet;
  variant?: "default" | "feature";
};

function ServiceCard({ service, Icon, variant = "default" }: ServiceCardProps) {
  const isFeature = variant === "feature";
  return (
    <motion.button
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      onClick={openQuote}
      className={cn(
        "group relative w-full overflow-hidden rounded-[28px] text-left bg-[color:var(--color-paper)] ring-edge h-full",
        "flex flex-col",
      )}
      type="button"
    >
      <div
        className={cn(
          "relative w-full overflow-hidden",
          isFeature ? "aspect-[16/10]" : "aspect-[16/11]",
        )}
      >
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(max-width: 1024px) 100vw, 600px"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--color-ink)]/40 via-transparent to-transparent" />
        <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 backdrop-blur-md pl-2 pr-3.5 py-1.5">
          <span className="h-6 w-6 rounded-full bg-[color:var(--color-accent-glow)] inline-flex items-center justify-center">
            <Icon className="h-3.5 w-3.5 text-[color:var(--color-accent-deep)]" />
          </span>
          <span className="text-xs font-medium tracking-tight">
            {service.duration}
          </span>
        </div>
      </div>

      <div className="p-6 lg:p-7 flex-1 flex flex-col">
        <h3
          className={cn(
            "font-display tracking-tight leading-tight",
            isFeature ? "text-2xl lg:text-3xl" : "text-xl lg:text-2xl",
          )}
        >
          {service.title}
        </h3>
        <p className="mt-2 text-[color:var(--color-ink)]/65 text-[15px] leading-relaxed text-balance">
          {service.sub}
        </p>
        <div className="mt-5 flex items-center justify-between gap-3 pt-4 border-t border-[color:var(--color-line)]">
          <span className="text-sm text-[color:var(--color-accent-deep)] font-medium">
            {service.from}
          </span>
          <span className="inline-flex items-center gap-1 text-sm text-[color:var(--color-ink)]/55 group-hover:text-[color:var(--color-ink)] transition-colors">
            Demander un devis
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </motion.button>
  );
}
