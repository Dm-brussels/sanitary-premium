"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Star, Quote } from "lucide-react";
import { REVIEWS } from "@/lib/data";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

export function Reviews() {
  return (
    <section
      id="reviews"
      className="relative py-20 lg:py-32 bg-[color:var(--color-paper-2)]/60"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid lg:grid-cols-[1fr_auto] gap-6 lg:items-end mb-14">
          <Reveal>
            <Eyebrow tone="copper">Ce qu&apos;ils en disent</Eyebrow>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl tracking-[-0.02em] leading-[1.02] text-balance max-w-3xl">
              4 800 interventions,{" "}
              <span className="italic text-[color:var(--color-accent-deep)]">
                4,9 étoiles de moyenne.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="flex items-center gap-4">
            <div className="text-right">
              <div className="font-display text-3xl tracking-tight">4,9/5</div>
              <div className="text-xs text-[color:var(--color-ink)]/55">
                Sur Google · Trustpilot
              </div>
            </div>
            <div className="flex flex-col gap-0.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star
                  key={i}
                  className="h-3.5 w-3.5 fill-[color:var(--color-accent)] text-[color:var(--color-accent)]"
                />
              ))}
            </div>
          </Reveal>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5 [&>*]:break-inside-avoid">
          {REVIEWS.map((r, i) => (
            <ReviewCard key={r.name} r={r} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewCard({
  r,
  index,
}: {
  r: (typeof REVIEWS)[number];
  index: number;
}) {
  const featured = index === 0 || index === 3;
  return (
    <Reveal delay={index * 0.06}>
      <motion.figure
        whileHover={{ y: -3 }}
        transition={{ duration: 0.3 }}
        className={
          featured
            ? "relative rounded-3xl p-6 lg:p-7 ring-edge bg-[color:var(--color-ink)] text-[color:var(--color-paper)]"
            : "relative rounded-3xl p-6 lg:p-7 ring-edge bg-[color:var(--color-paper)]"
        }
      >
        <Quote
          className={`h-7 w-7 mb-4 ${featured ? "text-[color:var(--color-accent-glow)]" : "text-[color:var(--color-accent)]"}`}
        />
        <blockquote
          className={`text-[15px] lg:text-base leading-relaxed text-balance ${featured ? "font-display text-2xl tracking-tight leading-[1.2]" : ""}`}
        >
          {r.text}
        </blockquote>
        <figcaption className="mt-6 flex items-center gap-3 pt-5 border-t border-[color:var(--color-line)]/40">
          <div className="relative h-10 w-10 rounded-full overflow-hidden ring-edge">
            <Image
              src={r.avatar}
              alt={r.name}
              fill
              sizes="48px"
              className="object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium">{r.name}</div>
            <div
              className={`text-xs ${featured ? "text-white/55" : "text-[color:var(--color-ink)]/55"}`}
            >
              {r.city} · {r.date}
            </div>
          </div>
          <div className="flex">
            {Array.from({ length: r.rating }).map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 fill-current ${featured ? "text-[color:var(--color-accent-glow)]" : "text-[color:var(--color-accent)]"}`}
              />
            ))}
          </div>
        </figcaption>
      </motion.figure>
    </Reveal>
  );
}
