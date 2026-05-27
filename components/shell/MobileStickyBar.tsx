"use client";

import { Phone, MessageCircle, FileText } from "lucide-react";
import { motion } from "motion/react";
import { BRAND } from "@/lib/data";
import { openQuote } from "@/components/quote/QuoteModal";

export function MobileStickyBar() {
  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.8, duration: 0.5 }}
      className="fixed bottom-3 inset-x-3 z-40 lg:hidden"
    >
      <div className="bg-[color:var(--color-ink)] text-[color:var(--color-paper)] rounded-2xl shadow-[var(--shadow-elev)] p-1.5 grid grid-cols-3 gap-1.5">
        <a
          href={`tel:${BRAND.phoneRaw}`}
          className="flex flex-col items-center justify-center gap-1 py-2.5 rounded-xl hover:bg-white/5 active:scale-[0.98] transition"
        >
          <Phone className="h-4 w-4" />
          <span className="text-[10px] uppercase tracking-wider">Appeler</span>
        </a>
        <a
          href={BRAND.whatsapp}
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center gap-1 py-2.5 rounded-xl hover:bg-white/5 active:scale-[0.98] transition"
        >
          <MessageCircle className="h-4 w-4" />
          <span className="text-[10px] uppercase tracking-wider">WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={openQuote}
          className="flex flex-col items-center justify-center gap-1 py-2.5 rounded-xl bg-[color:var(--color-accent)] active:scale-[0.98] transition"
        >
          <FileText className="h-4 w-4" />
          <span className="text-[10px] uppercase tracking-wider">Devis</span>
        </button>
      </div>
    </motion.div>
  );
}
