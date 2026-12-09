import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import SmoothScroll from "@/components/providers/SmoothScroll";
import "./globals.css";

// Neue Haas Display n'est pas fourni : Inter assure le repli typographique.
// Pour l'activer, déposer les .woff2 dans public/fonts et utiliser next/font/local.
const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-inter",
  display: "swap",
});

const TITLE = "Cymbiotika Case Study — DOE Media";
const DESCRIPTION =
  "Where others failed, DOE delivered. 49% Q4 revenue growth, 8X net subscribers, $80K+ weekly TikTok Shop GMV.";

export const metadata: Metadata = {
  title: {
    default: TITLE,
    template: "%s — DOE Media",
  },
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export const viewport: Viewport = {
  themeColor: "#F2EFE6",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
