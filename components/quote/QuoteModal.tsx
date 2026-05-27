"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Check,
  ArrowRight,
  ArrowLeft,
  Droplet,
  Flame,
  Bath,
  Waves,
  Filter,
  Wrench,
  AlertTriangle,
  Clock,
  Phone,
  Mail,
  MapPin,
  Upload,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { TIME_SLOTS } from "@/lib/data";

const QUOTE_EVENT = "sanitary:quote-open";

export function openQuote() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(QUOTE_EVENT));
  }
}

const SERVICES = [
  { id: "depannage", label: "Dépannage / fuite", Icon: Droplet },
  { id: "chaudiere", label: "Chaudière", Icon: Flame },
  { id: "sanitaire", label: "Salle de bain / sanitaire", Icon: Bath },
  { id: "debouchage", label: "Débouchage", Icon: Waves },
  { id: "detartrage", label: "Détartrage / eau", Icon: Filter },
  { id: "renovation", label: "Rénovation", Icon: Wrench },
];

const URGENCY = [
  {
    id: "now",
    title: "Urgence — maintenant",
    body: "Fuite active, plus d'eau, plus de chauffage",
    tone: "danger",
  },
  {
    id: "today",
    title: "Aujourd'hui",
    body: "Je peux attendre quelques heures",
    tone: "warn",
  },
  {
    id: "week",
    title: "Cette semaine",
    body: "Je planifie un rendez-vous",
    tone: "ok",
  },
  {
    id: "quote",
    title: "Devis pour un projet",
    body: "Rénovation, nouvelle installation",
    tone: "neutral",
  },
];

type FormState = {
  service: string;
  urgency: string;
  description: string;
  postalCode: string;
  address: string;
  slot: string;
  firstName: string;
  phone: string;
  email: string;
  consent: boolean;
};

const INITIAL: FormState = {
  service: "",
  urgency: "",
  description: "",
  postalCode: "",
  address: "",
  slot: "",
  firstName: "",
  phone: "",
  email: "",
  consent: false,
};

export function QuoteModal() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(INITIAL);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const handler = () => {
      setOpen(true);
      setStep(0);
      setDone(false);
    };
    window.addEventListener(QUOTE_EVENT, handler);
    return () => window.removeEventListener(QUOTE_EVENT, handler);
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = useCallback(() => {
    setOpen(false);
    setTimeout(() => {
      setForm(INITIAL);
      setStep(0);
      setDone(false);
    }, 300);
  }, []);

  const next = () => setStep((s) => Math.min(s + 1, 4));
  const prev = () => setStep((s) => Math.max(s - 1, 0));

  const submit = async () => {
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setSubmitting(false);
    setDone(true);
  };

  const canContinue = () => {
    if (step === 0) return !!form.service;
    if (step === 1) return !!form.urgency;
    if (step === 2) return form.postalCode.length >= 4;
    if (step === 3) return !!form.slot;
    if (step === 4)
      return (
        form.firstName.length > 0 &&
        form.phone.replace(/\s/g, "").length >= 8 &&
        form.consent
      );
    return false;
  };

  const totalSteps = 5;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] bg-[color:var(--color-ink)]/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6"
          onClick={close}
        >
          <motion.div
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full sm:max-w-2xl bg-[color:var(--color-paper)] rounded-t-3xl sm:rounded-3xl overflow-hidden shadow-[var(--shadow-elev)] max-h-[94vh] flex flex-col"
          >
            {/* Header */}
            <div className="px-6 sm:px-8 py-5 border-b border-[color:var(--color-line)] flex items-center justify-between bg-[color:var(--color-paper)]">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--color-accent-deep)] font-semibold">
                  Demande d&apos;intervention
                </p>
                <p className="font-display text-lg mt-0.5">
                  Réponse sous 90 secondes en heures ouvrables
                </p>
              </div>
              <button
                onClick={close}
                aria-label="Fermer"
                className="h-10 w-10 rounded-full hover:bg-[color:var(--color-paper-2)] inline-flex items-center justify-center"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Progress */}
            {!done && (
              <div className="px-6 sm:px-8 pt-4">
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: totalSteps }).map((_, i) => (
                    <div
                      key={i}
                      className={cn(
                        "h-1 flex-1 rounded-full transition-all duration-500",
                        i <= step
                          ? "bg-[color:var(--color-accent)]"
                          : "bg-[color:var(--color-line-strong)]",
                      )}
                    />
                  ))}
                </div>
                <p className="mt-2 text-xs text-[color:var(--color-ink)]/55">
                  Étape {step + 1} sur {totalSteps}
                </p>
              </div>
            )}

            {/* Body */}
            <div className="overflow-y-auto px-6 sm:px-8 py-6 flex-1">
              {done ? (
                <SuccessView onClose={close} />
              ) : (
                <div>
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {step === 0 && (
                      <Step
                        title="Quel service vous intéresse ?"
                        sub="Sélectionnez le type d'intervention. Vous pourrez préciser après."
                      >
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          {SERVICES.map((s) => {
                            const active = form.service === s.id;
                            return (
                              <button
                                key={s.id}
                                type="button"
                                onClick={() =>
                                  setForm({ ...form, service: s.id })
                                }
                                className={cn(
                                  "relative rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5",
                                  active
                                    ? "border-[color:var(--color-accent)] bg-white shadow-[var(--shadow-soft)]"
                                    : "border-[color:var(--color-line)] bg-white/50 hover:border-[color:var(--color-line-strong)]",
                                )}
                              >
                                <s.Icon
                                  className={cn(
                                    "h-5 w-5 mb-3",
                                    active
                                      ? "text-[color:var(--color-accent-deep)]"
                                      : "text-[color:var(--color-ink)]/60",
                                  )}
                                />
                                <span className="block text-sm font-medium leading-snug">
                                  {s.label}
                                </span>
                                {active && (
                                  <span className="absolute top-3 right-3 h-5 w-5 bg-[color:var(--color-accent)] rounded-full inline-flex items-center justify-center">
                                    <Check className="h-3 w-3 text-white" />
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </Step>
                    )}

                    {step === 1 && (
                      <Step
                        title="Quel est le degré d'urgence ?"
                        sub="Cela nous aide à allouer le bon technicien et le bon créneau."
                      >
                        <div className="grid gap-2.5">
                          {URGENCY.map((u) => {
                            const active = form.urgency === u.id;
                            const toneClass =
                              u.tone === "danger"
                                ? "border-[color:var(--color-danger)]/30"
                                : u.tone === "warn"
                                  ? "border-[color:var(--color-accent)]/40"
                                  : u.tone === "ok"
                                    ? "border-[color:var(--color-emerald)]/30"
                                    : "border-[color:var(--color-line-strong)]";
                            return (
                              <button
                                key={u.id}
                                type="button"
                                onClick={() =>
                                  setForm({ ...form, urgency: u.id })
                                }
                                className={cn(
                                  "relative w-full rounded-2xl border-2 p-4 text-left transition-all",
                                  active
                                    ? "bg-white border-[color:var(--color-ink)] shadow-[var(--shadow-soft)]"
                                    : `bg-white/50 ${toneClass} hover:bg-white`,
                                )}
                              >
                                <div className="flex items-start gap-3">
                                  <div
                                    className={cn(
                                      "h-9 w-9 rounded-full inline-flex items-center justify-center shrink-0",
                                      u.tone === "danger"
                                        ? "bg-[color:var(--color-danger-soft)] text-[color:var(--color-danger)]"
                                        : u.tone === "warn"
                                          ? "bg-[color:var(--color-accent-glow)] text-[color:var(--color-accent-deep)]"
                                          : u.tone === "ok"
                                            ? "bg-[color:var(--color-emerald-soft)] text-[color:var(--color-emerald)]"
                                            : "bg-[color:var(--color-paper-2)] text-[color:var(--color-ink)]",
                                    )}
                                  >
                                    {u.tone === "danger" ? (
                                      <AlertTriangle className="h-4 w-4" />
                                    ) : (
                                      <Clock className="h-4 w-4" />
                                    )}
                                  </div>
                                  <div>
                                    <div className="font-medium">{u.title}</div>
                                    <div className="text-sm text-[color:var(--color-ink)]/60 mt-0.5">
                                      {u.body}
                                    </div>
                                  </div>
                                  {active && (
                                    <span className="ml-auto h-5 w-5 bg-[color:var(--color-accent)] rounded-full inline-flex items-center justify-center">
                                      <Check className="h-3 w-3 text-white" />
                                    </span>
                                  )}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </Step>
                    )}

                    {step === 2 && (
                      <Step
                        title="Où devons-nous intervenir ?"
                        sub="Code postal pour vérifier la couverture, adresse exacte ensuite si vous le souhaitez."
                      >
                        <div className="grid gap-4">
                          <Field
                            label="Code postal"
                            icon={<MapPin className="h-4 w-4" />}
                          >
                            <input
                              inputMode="numeric"
                              maxLength={4}
                              value={form.postalCode}
                              onChange={(e) =>
                                setForm({
                                  ...form,
                                  postalCode: e.target.value.replace(/\D/g, ""),
                                })
                              }
                              placeholder="1050"
                              className="w-full bg-transparent outline-hidden text-base font-mono-num placeholder:text-[color:var(--color-ink)]/30"
                            />
                          </Field>
                          <Field label="Adresse (facultatif)">
                            <input
                              value={form.address}
                              onChange={(e) =>
                                setForm({ ...form, address: e.target.value })
                              }
                              placeholder="Rue, numéro, étage"
                              className="w-full bg-transparent outline-hidden text-base placeholder:text-[color:var(--color-ink)]/30"
                            />
                          </Field>
                          <Field label="Décrivez le problème en quelques mots">
                            <textarea
                              rows={3}
                              value={form.description}
                              onChange={(e) =>
                                setForm({
                                  ...form,
                                  description: e.target.value,
                                })
                              }
                              placeholder="Ex. fuite sous l'évier de cuisine depuis ce matin..."
                              className="w-full bg-transparent outline-hidden text-base resize-none placeholder:text-[color:var(--color-ink)]/30"
                            />
                          </Field>
                          <button
                            type="button"
                            className="flex items-center gap-2 text-sm text-[color:var(--color-accent-deep)] hover:underline w-fit"
                          >
                            <Upload className="h-4 w-4" />
                            Ajouter une photo (facultatif)
                          </button>
                        </div>
                      </Step>
                    )}

                    {step === 3 && (
                      <Step
                        title="Quand voulez-vous être dépanné ?"
                        sub="Plus c'est urgent, plus on priorise le créneau."
                      >
                        <div className="grid sm:grid-cols-2 gap-2.5">
                          {TIME_SLOTS.map((slot) => {
                            const active = form.slot === slot;
                            return (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => setForm({ ...form, slot })}
                                className={cn(
                                  "rounded-2xl border p-4 text-left text-sm font-medium transition-all",
                                  active
                                    ? "border-[color:var(--color-accent)] bg-white shadow-[var(--shadow-soft)]"
                                    : "border-[color:var(--color-line)] bg-white/50 hover:bg-white",
                                )}
                              >
                                {slot}
                                {active && (
                                  <Check className="float-right h-4 w-4 text-[color:var(--color-accent)]" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </Step>
                    )}

                    {step === 4 && (
                      <Step
                        title="Vos coordonnées — on vous rappelle"
                        sub="Pas de spam, vous êtes joint uniquement pour confirmer l'intervention."
                      >
                        <div className="grid gap-4">
                          <Field label="Prénom">
                            <input
                              value={form.firstName}
                              onChange={(e) =>
                                setForm({
                                  ...form,
                                  firstName: e.target.value,
                                })
                              }
                              placeholder="Camille"
                              className="w-full bg-transparent outline-hidden text-base placeholder:text-[color:var(--color-ink)]/30"
                            />
                          </Field>
                          <Field
                            label="Téléphone"
                            icon={<Phone className="h-4 w-4" />}
                          >
                            <input
                              inputMode="tel"
                              value={form.phone}
                              onChange={(e) =>
                                setForm({ ...form, phone: e.target.value })
                              }
                              placeholder="+32 4XX XX XX XX"
                              className="w-full bg-transparent outline-hidden text-base font-mono-num placeholder:text-[color:var(--color-ink)]/30"
                            />
                          </Field>
                          <Field
                            label="Email (facultatif)"
                            icon={<Mail className="h-4 w-4" />}
                          >
                            <input
                              type="email"
                              value={form.email}
                              onChange={(e) =>
                                setForm({ ...form, email: e.target.value })
                              }
                              placeholder="vous@exemple.be"
                              className="w-full bg-transparent outline-hidden text-base placeholder:text-[color:var(--color-ink)]/30"
                            />
                          </Field>
                          <label className="flex items-start gap-3 cursor-pointer mt-2">
                            <input
                              type="checkbox"
                              checked={form.consent}
                              onChange={(e) =>
                                setForm({
                                  ...form,
                                  consent: e.target.checked,
                                })
                              }
                              className="mt-1 h-4 w-4 accent-[color:var(--color-accent)]"
                            />
                            <span className="text-xs text-[color:var(--color-ink)]/60 leading-relaxed">
                              J&apos;accepte d&apos;être contacté pour la
                              demande ci-dessus. Mes données ne sont jamais
                              partagées avec un tiers (RGPD).
                            </span>
                          </label>
                        </div>
                      </Step>
                    )}
                  </motion.div>
                </div>
              )}
            </div>

            {/* Footer */}
            {!done && (
              <div className="px-6 sm:px-8 py-4 border-t border-[color:var(--color-line)] bg-[color:var(--color-paper-2)]/50 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={prev}
                  disabled={step === 0}
                  className={cn(
                    "inline-flex items-center gap-2 text-sm font-medium px-4 py-2.5 rounded-full transition-all",
                    step === 0
                      ? "opacity-30 cursor-not-allowed"
                      : "hover:bg-[color:var(--color-paper)]",
                  )}
                >
                  <ArrowLeft className="h-4 w-4" />
                  Retour
                </button>

                {step < totalSteps - 1 ? (
                  <button
                    type="button"
                    onClick={next}
                    disabled={!canContinue()}
                    className={cn(
                      "inline-flex items-center gap-2 text-sm font-medium px-5 py-3 rounded-full transition-all",
                      canContinue()
                        ? "bg-[color:var(--color-ink)] text-[color:var(--color-paper)] hover:bg-[color:var(--color-accent)]"
                        : "bg-[color:var(--color-line-strong)] text-[color:var(--color-ink)]/40 cursor-not-allowed",
                    )}
                  >
                    Continuer
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={submit}
                    disabled={!canContinue() || submitting}
                    className={cn(
                      "inline-flex items-center gap-2 text-sm font-medium px-5 py-3 rounded-full transition-all",
                      canContinue() && !submitting
                        ? "bg-[color:var(--color-accent)] text-white hover:bg-[color:var(--color-accent-deep)]"
                        : "bg-[color:var(--color-line-strong)] text-[color:var(--color-ink)]/40 cursor-not-allowed",
                    )}
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Envoi…
                      </>
                    ) : (
                      <>
                        Envoyer ma demande
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Step({
  title,
  sub,
  children,
}: {
  title: string;
  sub?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="font-display text-2xl sm:text-3xl tracking-tight text-balance">
        {title}
      </h2>
      {sub && (
        <p className="text-[color:var(--color-ink)]/60 mt-1.5 mb-6 text-sm leading-relaxed text-balance">
          {sub}
        </p>
      )}
      {children}
    </div>
  );
}

function Field({
  label,
  icon,
  children,
}: {
  label: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-wider text-[color:var(--color-ink)]/55 font-medium">
        {label}
      </span>
      <div className="mt-1.5 flex items-center gap-3 bg-white/70 border border-[color:var(--color-line)] rounded-xl px-4 py-3 focus-within:border-[color:var(--color-accent)] transition-colors">
        {icon && (
          <span className="text-[color:var(--color-ink)]/40">{icon}</span>
        )}
        {children}
      </div>
    </label>
  );
}

function SuccessView({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="text-center py-8"
    >
      <div className="mx-auto h-16 w-16 rounded-full bg-[color:var(--color-emerald-soft)] flex items-center justify-center mb-6">
        <Check className="h-8 w-8 text-[color:var(--color-emerald)]" />
      </div>
      <h3 className="font-display text-3xl tracking-tight text-balance">
        Demande reçue.
      </h3>
      <p className="text-[color:var(--color-ink)]/65 mt-2 max-w-md mx-auto text-balance">
        Un conseiller vous rappelle dans les 5 prochaines minutes en heures
        ouvrables pour confirmer le créneau et le tarif.
      </p>
      <div className="mt-8 grid sm:grid-cols-2 gap-3 max-w-md mx-auto">
        <a
          href="tel:+32493452072"
          className="rounded-full bg-[color:var(--color-ink)] text-white py-3 px-4 text-sm font-medium hover:bg-[color:var(--color-accent)] transition"
        >
          Appeler tout de suite
        </a>
        <button
          onClick={onClose}
          className="rounded-full border border-[color:var(--color-line-strong)] py-3 px-4 text-sm font-medium hover:bg-white transition"
        >
          Fermer
        </button>
      </div>
    </motion.div>
  );
}
