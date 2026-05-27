const WHATSAPP_MESSAGE =
  "Bonjour Sanitary Comfort, je vous contacte depuis votre site pour une demande de devis / intervention. Merci !";

export const BRAND = {
  name: "Sanitary Comfort",
  shortName: "Sanitary",
  tagline: "Plomberie · Chauffage · Sanitaire",
  phone: "0493 45 20 72",
  phoneRaw: "+32493452072",
  whatsapp: `https://wa.me/32493452072?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  email: "contact@sanitarycomfort.be",
  instagram: "https://instagram.com/sanitary.comfort",
  address: "Bruxelles · Brabant · Hainaut",
  vat: "BE 0XXX.XXX.XXX",
  hoursLabel: "7j/7 — 24h/24 pour les urgences",
} as const;

export const STATS = [
  { value: "< 60 min", label: "Délai moyen d'intervention" },
  { value: "12 ans", label: "D'expérience terrain" },
  { value: "4 800+", label: "Interventions réalisées" },
  { value: "4,9/5", label: "Note moyenne client" },
];

export const SERVICES = [
  {
    id: "depannage",
    title: "Dépannage urgent",
    sub: "Fuites, ruptures, refoulements — sur place en moins d'une heure.",
    duration: "30–60 min",
    from: "à partir de 95€",
    icon: "Droplet",
    image:
      "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "chaudiere",
    title: "Entretien & remplacement chaudière",
    sub: "Entretien annuel certifié, mise en conformité, remplacement gaz et mazout.",
    duration: "1–4 h",
    from: "à partir de 129€",
    icon: "Flame",
    image:
      "https://images.unsplash.com/photo-1581094271901-8022df4466f9?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "sanitaire",
    title: "Installation sanitaire",
    sub: "Salle de bain, WC, douche italienne, baignoire — pose et raccordements.",
    duration: "1–5 jours",
    from: "devis gratuit",
    icon: "Bath",
    image:
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "debouchage",
    title: "Débouchage haute pression",
    sub: "Canalisations, WC, évacuations — hydrocurage et caméra d'inspection.",
    duration: "45–90 min",
    from: "à partir de 119€",
    icon: "Waves",
    image:
      "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "detartrage",
    title: "Détartrage & traitement de l'eau",
    sub: "Protection des installations, adoucisseurs et purification.",
    duration: "1–3 h",
    from: "à partir de 149€",
    icon: "Filter",
    image:
      "https://images.unsplash.com/photo-1585412727339-54e4bae3bbf9?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "renovation",
    title: "Rénovation complète",
    sub: "Refonte salle de bain, plomberie générale, suivi de chantier de A à Z.",
    duration: "1–4 semaines",
    from: "devis sur mesure",
    icon: "Wrench",
    image:
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?auto=format&fit=crop&w=1400&q=80",
  },
];

export const REASONS = [
  {
    title: "Intervention en moins de 60 minutes",
    body: "Une équipe mobile en Brabant et Bruxelles, disponible 7j/7. Vous appelez, on roule.",
    icon: "Clock",
  },
  {
    title: "Tarif annoncé avant le premier geste",
    body: "Vous validez le prix avant qu'on touche à quoi que ce soit. Pas de mauvaise surprise sur la facture.",
    icon: "ReceiptText",
  },
  {
    title: "Paiement après satisfaction",
    body: "On ne facture qu'une fois le travail vérifié avec vous. C'est notre engagement.",
    icon: "Handshake",
  },
  {
    title: "Garantie 2 ans pièces et main d'œuvre",
    body: "Sur toutes les installations et réparations. Document remis à la fin du chantier.",
    icon: "ShieldCheck",
  },
  {
    title: "Techniciens certifiés et assurés",
    body: "Cerga Gaz, agrément chauffagiste agréé, RC pro et responsabilité décennale.",
    icon: "BadgeCheck",
  },
  {
    title: "Devis détaillé en 2h chrono",
    body: "Visite, mesures, plan d'intervention — vous recevez tout par mail dans la journée.",
    icon: "FileText",
  },
];

export const PROCESS = [
  {
    n: "01",
    title: "Vous appelez ou demandez un devis",
    body: "Un conseiller décroche en moins de 90 secondes. Diagnostic au téléphone, créneau confirmé sur l'instant.",
  },
  {
    n: "02",
    title: "Le technicien arrive équipé",
    body: "Camion préparé avec pièces courantes, outillage pro et matériel de protection des sols. Aucune attente côté logistique.",
  },
  {
    n: "03",
    title: "Diagnostic & devis transparent",
    body: "On vous montre le problème, on chiffre devant vous, on attend votre feu vert avant de toucher.",
  },
  {
    n: "04",
    title: "Réparation propre et garantie",
    body: "Travail soigné, chantier nettoyé, document de garantie remis. Vous payez après vérification.",
  },
];

export const REVIEWS = [
  {
    name: "Camille V.",
    city: "Ixelles",
    rating: 5,
    date: "il y a 3 semaines",
    text:
      "Fuite sous l'évier un dimanche soir. Réponse en 5 minutes, technicien chez nous en 40 minutes. Travail nickel et tarif identique à ce qui m'avait été annoncé au téléphone. Bluffé.",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Yannick D.",
    city: "Waterloo",
    rating: 5,
    date: "il y a 1 mois",
    text:
      "Remplacement chaudière gaz pour mise en conformité. Devis ultra clair, posé en une demi-journée, plus de chauffage le soir même. Service vraiment premium.",
    avatar:
      "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Sophie M.",
    city: "Uccle",
    rating: 5,
    date: "il y a 2 mois",
    text:
      "Refonte complète de notre salle de bain. Chantier livré dans le délai, finitions impeccables, et l'équipe est passée à 17h vérifier le silicone sec. On recommande les yeux fermés.",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Mehdi B.",
    city: "Schaerbeek",
    rating: 5,
    date: "il y a 1 semaine",
    text:
      "Débouchage canalisation principale, caméra envoyée pour identifier le bouchon. Pédagogique, propre, efficace. J'ai pris leur contrat d'entretien dans la foulée.",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Aurélie F.",
    city: "Wavre",
    rating: 5,
    date: "il y a 2 semaines",
    text:
      "On a fait passer trois plombiers avant Sanitary Comfort. Eux ont trouvé l'origine de la fuite en 20 minutes. Honnêtes, ponctuels, et la facture correspond au devis au centime près.",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
  },
  {
    name: "Olivier T.",
    city: "Bruxelles 1000",
    rating: 5,
    date: "il y a 4 jours",
    text:
      "Entretien annuel de la chaudière + détartrage. Rapport remis en main propre, conseils pour la durée de vie. Rien à redire, on garde leur numéro en favori.",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
  },
];

export const ZONES = [
  "Bruxelles",
  "Ixelles",
  "Uccle",
  "Etterbeek",
  "Saint-Gilles",
  "Schaerbeek",
  "Forest",
  "Anderlecht",
  "Woluwe",
  "Waterloo",
  "La Hulpe",
  "Wavre",
  "Genval",
  "Rixensart",
  "Braine-l'Alleud",
  "Nivelles",
  "Tubize",
  "Hal",
  "Vilvorde",
  "Tervuren",
  "Overijse",
  "Louvain-la-Neuve",
];

export const GUARANTEES = [
  {
    title: "Garantie 2 ans",
    body: "Pièces et main d'œuvre, document signé remis à la fin du chantier.",
    icon: "ShieldCheck",
  },
  {
    title: "Devis gratuit",
    body: "Déplacement et estimation offerts pour toute nouvelle installation.",
    icon: "FileText",
  },
  {
    title: "Tarifs transparents",
    body: "Prix annoncé avant intervention. Pas de frais cachés sur la facture.",
    icon: "ReceiptText",
  },
  {
    title: "Paiement après satisfaction",
    body: "Vous validez le travail avant de régler. C'est non négociable.",
    icon: "Handshake",
  },
];

export const CERTIFICATIONS = [
  "Cerga Gaz",
  "Agréé chauffage agréé",
  "RC Pro · Décennale",
  "Membre Constructiv",
  "Label Plomberie+",
  "Banque Carrefour Entreprises",
];

export const FAQ = [
  {
    q: "En combien de temps intervenez-vous en cas d'urgence ?",
    a: "En moyenne en moins de 60 minutes à Bruxelles et en Brabant. Pour les urgences réelles (fuite active, panne chauffage en hiver, dégât des eaux), une équipe est déployée en priorité absolue 7j/7.",
  },
  {
    q: "Vos tarifs sont-ils vraiment communiqués avant l'intervention ?",
    a: "Oui. Après diagnostic sur place, vous recevez un tarif fixe écrit. Aucun travail n'est commencé sans votre accord explicite. Le devis est gratuit et sans engagement.",
  },
  {
    q: "Travaillez-vous le week-end et les jours fériés ?",
    a: "Nous opérons 7j/7 pour les urgences. Les interventions planifiées (entretien, installation) sont réalisées du lundi au samedi sur créneau choisi.",
  },
  {
    q: "Êtes-vous certifiés pour le gaz et la mise en conformité ?",
    a: "Nous sommes habilités Cerga Gaz, ce qui est obligatoire pour toute intervention gaz en Belgique. Nous délivrons le rapport d'entretien officiel exigé par votre assurance habitation.",
  },
  {
    q: "Quelle garantie offrez-vous sur vos travaux ?",
    a: "Toutes nos prestations sont couvertes par une garantie 2 ans pièces et main d'œuvre. Pour les chantiers de rénovation, la garantie décennale s'applique en plus de notre couverture RC professionnelle.",
  },
  {
    q: "Acceptez-vous les paiements par virement / Bancontact ?",
    a: "Oui — Bancontact mobile, virement immédiat, carte bancaire et espèces. Vous recevez systématiquement une facture détaillée TVAC.",
  },
];

export const URGENCY_FLAGS = [
  "Fuite active",
  "Plus d'eau chaude",
  "Plus de chauffage",
  "WC bouché",
  "Refoulement",
  "Chaudière en panne",
  "Dégât des eaux",
  "Autre",
];

export const TIME_SLOTS = [
  "Le plus vite possible",
  "Aujourd'hui en journée",
  "Aujourd'hui en soirée",
  "Demain matin",
  "Demain après-midi",
  "Cette semaine",
];
