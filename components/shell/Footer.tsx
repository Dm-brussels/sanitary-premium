"use client";

import {
  Phone,
  Mail,
  MapPin,
  Camera,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { BRAND, SERVICES, ZONES } from "@/lib/data";

export function Footer() {
  return (
    <footer className="relative pt-20 pb-32 lg:pb-12 bg-[color:var(--color-ink)] text-[color:var(--color-paper)]">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10 lg:gap-12">
          {/* Brand column */}
          <div>
            <div className="font-display text-2xl">
              Sanitary
              <span className="italic text-[color:var(--color-accent-glow)]">
                Comfort
              </span>
            </div>
            <p className="mt-3 text-white/60 leading-relaxed max-w-sm text-sm">
              Plombier-chauffagiste premium en Belgique. Intervention rapide,
              tarifs transparents, paiement après satisfaction.
            </p>

            <div className="mt-6 flex flex-col gap-2.5 text-sm">
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="inline-flex items-center gap-2.5 text-white/85 hover:text-white transition-colors"
              >
                <Phone className="h-4 w-4 text-[color:var(--color-accent-glow)]" />
                <span className="font-mono-num">{BRAND.phone}</span>
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex items-center gap-2.5 text-white/85 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4 text-[color:var(--color-accent-glow)]" />
                {BRAND.email}
              </a>
              <div className="inline-flex items-center gap-2.5 text-white/85">
                <MapPin className="h-4 w-4 text-[color:var(--color-accent-glow)]" />
                {BRAND.address}
              </div>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={BRAND.whatsapp}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="h-10 w-10 rounded-full bg-white/10 hover:bg-white/15 flex items-center justify-center transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="h-10 w-10 rounded-full bg-white/10 hover:bg-white/15 flex items-center justify-center transition-colors"
              >
                <Camera className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.22em] text-white/45 font-semibold mb-5">
              Services
            </div>
            <ul className="flex flex-col gap-3 text-sm">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a
                    href="#services"
                    className="text-white/75 hover:text-white transition-colors"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.22em] text-white/45 font-semibold mb-5">
              Zones
            </div>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
              {ZONES.slice(0, 14).map((z) => (
                <li key={z} className="text-white/75">
                  {z}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.22em] text-white/45 font-semibold mb-5">
              Maison
            </div>
            <ul className="flex flex-col gap-3 text-sm">
              <li>
                <a
                  href="#process"
                  className="text-white/75 hover:text-white transition-colors"
                >
                  Notre méthode
                </a>
              </li>
              <li>
                <a
                  href="#reviews"
                  className="text-white/75 hover:text-white transition-colors"
                >
                  Avis clients
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="text-white/75 hover:text-white transition-colors"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="#zones"
                  className="text-white/75 hover:text-white transition-colors"
                >
                  Zones desservies
                </a>
              </li>
            </ul>

            <div className="mt-8 inline-flex items-center gap-2 text-xs text-[color:var(--color-accent-glow)]">
              <ShieldCheck className="h-3.5 w-3.5" />
              {BRAND.hoursLabel}
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between text-xs text-white/45">
          <div>
            © {new Date().getFullYear()} Sanitary Comfort — TVA{" "}
            {BRAND.vat}. Tous droits réservés.
          </div>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-white/75 transition-colors">
              Mentions légales
            </a>
            <a href="#" className="hover:text-white/75 transition-colors">
              Politique de confidentialité
            </a>
            <a href="#" className="hover:text-white/75 transition-colors">
              CGV
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
