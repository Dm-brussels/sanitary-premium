"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, Menu, X, MessageCircle } from "lucide-react";
import { BRAND } from "@/lib/data";
import { cn } from "@/lib/cn";
import { openQuote } from "@/components/quote/QuoteModal";

const NAV = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "Méthode" },
  { href: "#reviews", label: "Avis" },
  { href: "#zones", label: "Zones" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-[color:var(--color-paper)]/85 backdrop-blur-md border-b border-[color:var(--color-line)]"
            : "bg-transparent",
        )}
      >
        <div className="mx-auto max-w-7xl px-5 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-6">
          <a href="#top" className="flex items-baseline gap-2 group">
            <span className="font-display text-2xl lg:text-[28px] tracking-tight font-medium leading-none">
              Sanitary<span className="italic text-[color:var(--color-accent-deep)]">Comfort</span>
            </span>
            <span className="hidden sm:inline-block h-1.5 w-1.5 rounded-full bg-[color:var(--color-accent)] translate-y-[-2px]" />
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="px-4 py-2 text-sm text-[color:var(--color-ink)]/75 hover:text-[color:var(--color-ink)] transition-colors rounded-full hover:bg-[color:var(--color-paper-2)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 lg:gap-3">
            <a
              href={`tel:${BRAND.phoneRaw}`}
              className="hidden md:inline-flex items-center gap-2 text-sm font-medium text-[color:var(--color-ink)] hover:text-[color:var(--color-accent-deep)] transition-colors"
            >
              <Phone className="h-4 w-4" />
              <span className="font-mono-num">{BRAND.phone}</span>
            </a>
            <button
              type="button"
              onClick={openQuote}
              className="hidden lg:inline-flex items-center gap-2 rounded-full bg-[color:var(--color-ink)] text-[color:var(--color-paper)] px-4 lg:px-5 py-2.5 text-sm font-medium hover:bg-[color:var(--color-accent)] transition-colors"
            >
              <span>Devis gratuit</span>
              <span aria-hidden className="inline-block h-1.5 w-1.5 rounded-full bg-[color:var(--color-accent-glow)]" />
            </button>
            <button
              type="button"
              aria-label="Menu"
              onClick={() => setOpen(true)}
              className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-full hover:bg-[color:var(--color-paper-2)]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[color:var(--color-ink)]/85 backdrop-blur-sm lg:hidden"
            onClick={() => setOpen(false)}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="absolute right-0 top-0 h-full w-[88%] max-w-sm bg-[color:var(--color-paper)] p-6 flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-xl">Sanitary<span className="italic text-[color:var(--color-accent-deep)]">Comfort</span></span>
                <button
                  type="button"
                  aria-label="Fermer"
                  onClick={() => setOpen(false)}
                  className="h-10 w-10 inline-flex items-center justify-center rounded-full hover:bg-[color:var(--color-paper-2)]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-8 flex flex-col">
                {NAV.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="py-4 text-2xl font-display border-b border-[color:var(--color-line)]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="mt-auto flex flex-col gap-3">
                <a
                  href={`tel:${BRAND.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--color-ink)] text-[color:var(--color-paper)] py-3.5 text-sm font-medium"
                >
                  <Phone className="h-4 w-4" /> Appeler {BRAND.phone}
                </a>
                <a
                  href={BRAND.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[color:var(--color-line-strong)] py-3.5 text-sm font-medium"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    openQuote();
                  }}
                  className="inline-flex items-center justify-center rounded-full bg-[color:var(--color-accent)] text-white py-3.5 text-sm font-medium"
                >
                  Demander un devis
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
