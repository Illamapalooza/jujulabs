import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  IBM_Plex_Mono,
  Instrument_Sans,
  Instrument_Serif,
  Press_Start_2P,
  Silkscreen,
} from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-editorial",
  display: "swap",
});

const pressStart = Press_Start_2P({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pixel",
  display: "swap",
});

const silkscreen = Silkscreen({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-silkscreen",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RAFTEL TOWN · jujulabs — Engineering Studio",
  description:
    "Explore Raftel Town — Julius Baliling's interactive Pokémon Emerald-themed engineering studio. Web applications, agentic AI systems, and workflow automation from Cagayan de Oro, Philippines.",
  metadataBase: new URL("https://jujulabs.co"),
  openGraph: {
    title: "RAFTEL TOWN · jujulabs — Engineering Studio",
    description:
      "Web apps, agentic systems, and automation — engineered to ship from Raftel Town.",
    url: "https://jujulabs.co",
    siteName: "jujulabs",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-image.png", width: 1920, height: 640 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "RAFTEL TOWN · jujulabs — Engineering Studio",
    description:
      "Web apps, agentic systems, and automation — engineered to ship from Raftel Town.",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    other: {
      "facebook-domain-verification": "r32avyba3hpm7n03ijur6hz1f9plj1",
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${instrumentSerif.variable} ${pressStart.variable} ${silkscreen.variable} ${instrumentSans.variable} ${plexMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
