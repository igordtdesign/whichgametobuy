import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Hanken_Grotesk, Instrument_Serif } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  variable: "--font-bricolage",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-hanken",
});

// Instrument Serif: serifa editorial, estreita — cabe numa linha só.
const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["italic", "normal"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-instrument",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const TITLE = "WhichGameToBuy — ache seu próximo jogo conversando";
const DESCRIPTION =
  "Descreve o clima, o tempo que você tem e os gêneros que ama ou odeia. A WhichGameToBuy vasculha a Steam e devolve recomendações honestas, com o motivo de cada escolha.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s · WhichGameToBuy",
  },
  description: DESCRIPTION,
  applicationName: "WhichGameToBuy",
  authors: [{ name: "Igor Dalmolin", url: "https://igordalmolin.com.br" }],
  creator: "Igor Dalmolin",
  keywords: [
    "recomendação de jogos",
    "qual jogo comprar",
    "jogos na Steam",
    "descobrir jogos",
    "game recommendations",
    "what game to buy",
    "Steam game finder",
    "recomendador de jogos por IA",
    "próximo jogo",
  ],
  category: "games",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "WhichGameToBuy",
    title: TITLE,
    description: DESCRIPTION,
    url: "/",
    locale: "pt_BR",
    alternateLocale: ["en_US", "es_ES"],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    creator: "@igordalmolin",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0c08",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${bricolage.variable} ${hanken.variable} ${instrumentSerif.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
