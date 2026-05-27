"use client";

import { MapPin, Navigation } from "lucide-react";
import { ZONES } from "@/lib/data";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { openQuote } from "@/components/quote/QuoteModal";

export function Zones() {
  return (
    <section id="zones" className="relative py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-20 items-center">
          <Reveal>
            <Eyebrow tone="copper">Zones desservies</Eyebrow>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl tracking-[-0.02em] leading-[1.02] text-balance">
              Bruxelles, Brabant, Hainaut —{" "}
              <span className="italic text-[color:var(--color-accent-deep)]">
                partout sous 60 minutes.
              </span>
            </h2>
            <p className="mt-6 text-lg text-[color:var(--color-ink)]/65 leading-relaxed text-balance max-w-xl">
              Nos trois antennes mobiles couvrent l&apos;axe Bruxelles —
              Waterloo — Wavre. Délais maîtrisés, déplacement intégré au devis,
              jamais en supplément surprise.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {ZONES.map((z) => (
                <span
                  key={z}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[color:var(--color-paper-2)] px-3.5 py-1.5 text-sm border border-[color:var(--color-line)] hover:bg-white transition-colors"
                >
                  <span className="h-1 w-1 rounded-full bg-[color:var(--color-accent)]" />
                  {z}
                </span>
              ))}
            </div>

            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <button
                onClick={openQuote}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--color-ink)] text-[color:var(--color-paper)] px-6 py-3.5 text-sm font-medium hover:bg-[color:var(--color-accent)] transition-colors"
              >
                Vérifier ma zone
                <Navigation className="h-4 w-4" />
              </button>
              <a
                href="tel:+32493452072"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[color:var(--color-line-strong)] px-6 py-3.5 text-sm font-medium hover:bg-[color:var(--color-paper-2)] transition-colors"
              >
                <MapPin className="h-4 w-4" />
                Demander par téléphone
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <CoverageRadar />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const POINTS = [
  { name: "Vilvorde", x: 52, y: 18, primary: false, delay: 0 },
  { name: "Bruxelles", x: 45, y: 42, primary: true, delay: 0.1 },
  { name: "Ixelles", x: 50, y: 50, primary: false, delay: 0.2 },
  { name: "Tervuren", x: 64, y: 44, primary: false, delay: 0.3 },
  { name: "Uccle", x: 42, y: 58, primary: false, delay: 0.4 },
  { name: "Waterloo", x: 48, y: 72, primary: true, delay: 0.5 },
  { name: "Wavre", x: 68, y: 64, primary: true, delay: 0.6 },
  { name: "LLN", x: 74, y: 78, primary: false, delay: 0.7 },
];

function CoverageRadar() {
  return (
    <div className="relative aspect-square rounded-[32px] overflow-hidden ring-edge shadow-[var(--shadow-soft)] bg-gradient-to-br from-[color:var(--color-ink)] via-[#101b32] to-[#1b2a4a]">
      {/* Soft glow blobs */}
      <div
        aria-hidden
        className="absolute -top-24 -right-24 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle_at_center,var(--color-accent)_0%,transparent_60%)] opacity-40"
      />
      <div
        aria-hidden
        className="absolute -bottom-32 -left-32 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle_at_center,#3b82f6_0%,transparent_60%)] opacity-25"
      />

      {/* Fine grid texture */}
      <svg
        className="absolute inset-0 w-full h-full opacity-15"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden
      >
        <defs>
          <pattern
            id="grid-z"
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 6 0 L 0 0 0 6"
              fill="none"
              stroke="white"
              strokeWidth="0.15"
            />
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#grid-z)" />
      </svg>

      {/* Concentric coverage rings centered on Bruxelles (45, 42) */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden
      >
        <defs>
          <radialGradient id="bx-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.55" />
            <stop offset="55%" stopColor="var(--color-accent)" stopOpacity="0.12" />
            <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Filled glow circle */}
        <circle cx="45" cy="42" r="42" fill="url(#bx-glow)" />

        {/* Rings */}
        {[14, 24, 34, 44].map((r, i) => (
          <circle
            key={r}
            cx="45"
            cy="42"
            r={r}
            fill="none"
            stroke="var(--color-accent-glow)"
            strokeOpacity={0.35 - i * 0.06}
            strokeWidth="0.3"
            strokeDasharray={i === 3 ? "0.8 1.2" : "1.4 1.4"}
          />
        ))}

        {/* Center crosshair */}
        <line
          x1="45"
          y1="38"
          x2="45"
          y2="46"
          stroke="var(--color-accent-glow)"
          strokeOpacity="0.5"
          strokeWidth="0.25"
        />
        <line
          x1="41"
          y1="42"
          x2="49"
          y2="42"
          stroke="var(--color-accent-glow)"
          strokeOpacity="0.5"
          strokeWidth="0.25"
        />

        {/* Sweep arc (radar-like) */}
        <g style={{ transformOrigin: "45% 42%" }}>
          <path
            d="M 45 42 L 88 42 A 43 43 0 0 0 76 11 Z"
            fill="url(#bx-glow)"
            opacity="0.35"
          />
        </g>
      </svg>

      {/* Pin points */}
      {POINTS.map((p) => (
        <div
          key={p.name}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
        >
          <div className="relative flex items-center">
            {p.primary && (
              <span
                className="absolute -left-2 h-7 w-7 rounded-full bg-[color:var(--color-accent)]/40 animate-ping"
                style={{ animationDelay: `${p.delay}s` }}
              />
            )}
            <span
              className={`relative inline-block rounded-full ring-2 ring-white shadow-md ${
                p.primary
                  ? "h-3.5 w-3.5 bg-[color:var(--color-accent)]"
                  : "h-2.5 w-2.5 bg-white"
              }`}
            />
            <span
              className={`ml-2 inline-block rounded-md px-1.5 py-0.5 text-[10px] font-semibold tracking-tight whitespace-nowrap ${
                p.primary
                  ? "bg-[color:var(--color-accent)] text-white shadow-sm"
                  : "bg-white/10 text-white/85 backdrop-blur-sm"
              }`}
            >
              {p.name}
            </span>
          </div>
        </div>
      ))}

      {/* Top label */}
      <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] font-semibold text-white/85">
        <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--color-accent-glow)] animate-pulse" />
        Couverture temps réel
      </div>

      {/* Top-right: live counter */}
      <div className="absolute top-4 right-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 px-3.5 py-2 text-right">
        <div className="text-[9px] uppercase tracking-wider text-white/55 font-semibold">
          Antennes mobiles
        </div>
        <div className="text-base font-display text-white tracking-tight font-mono-num leading-tight">
          3 actives
        </div>
      </div>

      {/* Bottom badge */}
      <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-md border border-white/15 text-white rounded-2xl p-4 flex items-center gap-3 shadow-[var(--shadow-elev)]">
        <div className="h-10 w-10 rounded-xl bg-[color:var(--color-accent)] inline-flex items-center justify-center shrink-0">
          <Navigation className="h-4 w-4 text-white" />
        </div>
        <div className="leading-tight min-w-0">
          <div className="text-[10px] uppercase tracking-wider text-white/55 font-semibold">
            Rayon d&apos;intervention
          </div>
          <div className="text-sm font-medium truncate">
            Bruxelles · Brabant Wallon · Brabant Flamand
          </div>
        </div>
      </div>
    </div>
  );
}
