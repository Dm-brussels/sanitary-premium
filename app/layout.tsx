import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sanitary Comfort — Plombier, chauffagiste & sanitaire 7j/7 en Belgique",
  description:
    "Intervention rapide en plomberie, chauffage et sanitaire. Devis transparent, dépannage 24/7, entretien chaudière, débouchage, fuites. Service premium dans toute la Belgique.",
  metadataBase: new URL("https://sanitarycomfort.be"),
  openGraph: {
    title: "Sanitary Comfort — Plombier & chauffagiste premium",
    description:
      "Intervention en moins de 60 minutes. Tarifs transparents. Disponible 24/7.",
    type: "website",
    locale: "fr_BE",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1320",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr-BE"
      className={`${bricolage.variable} ${inter.variable} antialiased`}
    >
      <body className="bg-[color:var(--color-paper)] text-[color:var(--color-ink)] min-h-screen">
        {children}
      </body>
    </html>
  );
}
