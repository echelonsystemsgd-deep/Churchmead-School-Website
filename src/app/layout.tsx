import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteProvider } from "@/components/SiteProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";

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

export const metadata: Metadata = {
  metadataBase: new URL("https://churchmead.org"),
  title: {
    default: "Churchmead Church of England School | Datchet, Berkshire",
    template: "%s | Churchmead Church of England School",
  },
  description:
    "Churchmead Church of England School in Datchet, Berkshire. Life in all its fullness (John 10:10). Year 7 and Sixth Form admissions, 2026/27 term dates, curriculum, safeguarding, and parent services.",
  alternates: {
    canonical: "/",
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
