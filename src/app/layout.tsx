import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteProvider } from "@/components/SiteProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";
import { JsonLd, SCHOOL_ORGANIZATION_JSONLD } from "@/components/JsonLd";
import { getSiteUrl } from "@/lib/site-url";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const SITE_URL = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Churchmead Church of England School | Secondary School & Sixth Form in Datchet, Berkshire",
    template: "%s | Churchmead Church of England School, Datchet",
  },
  description:
    "Churchmead Church of England School in Datchet, Berkshire. Secondary education and Sixth Form rooted in Courage, Compassion and Commitment. Call 01753 211330.",
  icons: {
    icon: [{ url: "/images/churchmead-crest.png", type: "image/png" }],
    apple: [{ url: "/images/churchmead-crest.png", type: "image/png" }],
    shortcut: ["/images/churchmead-crest.png"],
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: SITE_URL,
    siteName: "Churchmead Church of England School",
    title:
      "Churchmead Church of England School | Secondary School & Sixth Form in Datchet, Berkshire",
    description:
      "Churchmead Church of England School in Datchet, Berkshire. Secondary education and Sixth Form rooted in Courage, Compassion and Commitment. Call 01753 211330.",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Churchmead Church of England School | Secondary School & Sixth Form in Datchet, Berkshire",
    description:
      "Churchmead Church of England School in Datchet, Berkshire. Secondary education and Sixth Form rooted in Courage, Compassion and Commitment. Call 01753 211330.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${newsreader.variable} ${plusJakarta.variable}`}>
      <body className="min-h-screen bg-parchment text-ink antialiased">
        <JsonLd data={SCHOOL_ORGANIZATION_JSONLD} />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteProvider>
          <Header />
          <main id="main-content" className="min-h-[70vh]">
            {children}
          </main>
          <Footer />
          <MobileActionBar />
        </SiteProvider>
      </body>
    </html>
  );
}
