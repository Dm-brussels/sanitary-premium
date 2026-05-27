"use client";

import Image from "next/image";
import {
  Phone,
  ArrowRight,
  Star,
  MessageCircle,
  ShieldCheck,
  Clock,
} from "lucide-react";
import { BRAND, STATS } from "@/lib/data";
import { openQuote } from "@/components/quote/QuoteModal";

export function Hero() {
  return (
    <section
      id="top"
      className="relative pt-28 lg:pt-36 pb-20 lg:pb-28 overflow-hidden"
    >
      {/* Background ornamentation */}
      <div
        aria-hidden
        className="absolute -top-40 -right-40 h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle_at_center,var(--color-accent-glow)_0%,transparent_60%)] opacity-60 pointer-events-none"
      />
      <div
        aria-hidden
        className="absolute -bottom-32 -left-32 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_at_center,var(--color-paper-3)_0%,transparent_60%)] opacity-70 pointer-events-none"
      />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
        {/* Left: text */}
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[color:var(--color-line-strong)] bg-white/50 backdrop-blur-sm pl-1.5 pr-4 py-1.5 text-xs">
            <span className="inline-flex items-center gap-1 rounded-full bg-[color:var(--color-emerald)] text-white px-2 py-0.5 text-[10px] font-semibold tracking-wider uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
              Live
            </span>
            <span className="text-[color:var(--color-ink)]/75 font-medium">
              3 équipes en intervention · 2 disponibles maintenant
            </span>
          </div>

          <h1 className="mt-6 font-display text-[44px] sm:text-6xl lg:text-[80px] leading-[0.95] tracking-[-0.025em] text-balance">
            Votre confort,
            <br />
            notre{" "}
            <span className="italic font-light text-[color:var(--color-accent-deep)]">
              obsession quotidienne.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-[color:var(--color-ink)]/70 leading-relaxed text-balance">
            Plomberie, chauffage et sanitaire — équipe mobile en moins de 60
            minutes en Belgique. Tarifs annoncés avant le premier geste.
            Paiement après satisfaction.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={openQuote}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[color:var(--color-ink)] text-[color:var(--color-paper)] px-7 py-4 text-base font-medium hover:bg-[color:var(--color-accent)] transition-all shadow-[var(--shadow-accent)]"
            >
              <span>Demander une intervention</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-white/60 backdrop-blur-sm border border-[color:var(--color-line-strong)] px-6 py-4 text-base font-medium hover:bg-white transition-all"
            >
              <Phone className="h-4 w-4" />
              <span className="font-mono-num">{BRAND.phone}</span>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[color:var(--color-ink)]/65">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star
                    key={i}
                    className="h-3.5 w-3.5 fill-[color:var(--color-accent)] text-[color:var(--color-accent)]"
                  />
                ))}
              </div>
              <span>
                <strong className="text-[color:var(--color-ink)] font-semibold">
                  4,9/5
                </strong>{" "}
                · 4 800+ avis
              </span>
            </div>
            <div className="h-3 w-px bg-[color:var(--color-line-strong)]" />
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-3.5 w-3.5 text-[color:var(--color-emerald)]" />
              <span>Certifié Cerga Gaz</span>
            </div>
            <div className="h-3 w-px bg-[color:var(--color-line-strong)]" />
            <a
              href={BRAND.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 underline-offset-2 hover:underline"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp 7j/7
            </a>
          </div>
        </div>

        {/* Right: visual */}
        <div className="relative">
          <div className="relative">
            {/* Main image card */}
            <div className="relative aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5] rounded-[28px] overflow-hidden shadow-[var(--shadow-elev)] ring-edge">
              <Image
                src="https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=1400&q=80"
                alt="Plombier-chauffagiste Sanitary Comfort en intervention"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--color-ink)]/60 via-transparent to-transparent" />

              {/* Bottom info chip */}
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                <div className="rounded-2xl bg-white/95 backdrop-blur-md p-3 pr-4 flex items-center gap-3 shadow-[var(--shadow-soft)]">
                  <div className="h-9 w-9 rounded-full bg-[color:var(--color-emerald-soft)] inline-flex items-center justify-center">
                    <Clock className="h-4 w-4 text-[color:var(--color-emerald)]" />
                  </div>
                  <div className="leading-tight">
                    <div className="text-[10px] uppercase tracking-wider text-[color:var(--color-ink)]/55 font-medium">
                      En intervention
                    </div>
                    <div className="text-sm font-semibold">
                      Ixelles · arrivée dans 18 min
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating top stat card */}
            <div className="hidden sm:block absolute -top-6 -left-6 lg:-left-10 bg-[color:var(--color-paper)] rounded-2xl shadow-[var(--shadow-elev)] p-4 w-[200px] border border-[color:var(--color-line)]">
              <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--color-accent-deep)]">
                <Star className="h-3.5 w-3.5 fill-[color:var(--color-accent)] text-[color:var(--color-accent)]" />
                Avis vérifiés
              </div>
              <div className="mt-1 font-display text-3xl tracking-tight">
                4,9<span className="text-[color:var(--color-ink)]/40 text-xl">/5</span>
              </div>
              <div className="text-xs text-[color:var(--color-ink)]/55 leading-snug">
                Sur plus de 4 800 interventions réalisées en Belgique.
              </div>
            </div>

            {/* Floating bottom card */}
            <div className="hidden sm:block absolute -bottom-8 -right-4 lg:-right-10 bg-[color:var(--color-ink)] text-[color:var(--color-paper)] rounded-2xl shadow-[var(--shadow-elev)] p-5 w-[230px]">
              <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-[color:var(--color-accent-glow)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--color-accent-glow)] animate-pulse" />
                Délai moyen
              </div>
              <div className="mt-1.5 font-display text-3xl tracking-tight">
                47 minutes
              </div>
              <div className="text-xs text-white/65 leading-snug mt-0.5">
                Entre votre appel et l&apos;arrivée du technicien sur Bruxelles.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="relative mt-20 lg:mt-28 mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-3xl bg-[color:var(--color-line)] ring-edge-strong">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="bg-[color:var(--color-paper)] p-6 lg:p-8"
            >
              <div className="font-display text-4xl lg:text-5xl tracking-tight">
                {s.value}
              </div>
              <div className="text-sm text-[color:var(--color-ink)]/60 mt-2 leading-snug">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
