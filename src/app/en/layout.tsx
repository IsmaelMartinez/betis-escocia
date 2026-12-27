import type { Metadata } from "next";

const title = "Real Betis supporters club in Edinburgh - Peña Bética Escocesa";
const description =
  "The Real Betis supporters club in Edinburgh, Scotland. We watch every Betis match at the Polwarth Tavern, and everyone is welcome.";

// What the English pages show when shared, in place of the Spanish defaults.
// No openGraph.url: it would give every page the home page's address.
export const metadata: Metadata = {
  description,
  openGraph: {
    type: "website",
    locale: "en_GB",
    alternateLocale: "es_ES",
    title,
    description,
    siteName: "Peña Bética Escocesa",
    images: [
      {
        url: "/images/logo_no_texto.jpg",
        width: 1200,
        height: 630,
        alt: "Peña Bética Escocesa",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@rbetisescocia",
    creator: "@rbetisescocia",
    title,
    description,
    images: ["/images/logo_no_texto.jpg"],
  },
};

export default function EnglishLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
