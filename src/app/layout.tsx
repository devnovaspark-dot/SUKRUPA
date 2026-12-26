import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileDonateBar } from "@/components/MobileDonateBar";
import { ScrollProgressBar } from "@/components/MotionPrimitives";

const bricolage = localFont({
  src: "../../public/fonts/bricolage-grotesque.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
});

const hanken = localFont({
  src: "../../public/fonts/hanken-grotesk.woff2",
  variable: "--font-hanken",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SUKRUPA USA — Creating Opportunities",
    template: "%s | SUKRUPA USA",
  },
  description:
    "SUKRUPA USA connects students, schools, and communities across borders so that children from every background can learn, lead, and rise.",
  openGraph: {
    title: "SUKRUPA USA — Creating Opportunities",
    description:
      "Connecting classrooms, communities, and young leaders through Buddies Beyond Borders and holistic education.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${hanken.variable}`}>
      <body className="min-h-screen flex flex-col bg-cloud text-navy antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-navy focus:text-white focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold"
        >
          Skip to content
        </a>
        <ScrollProgressBar />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileDonateBar />
      </body>
    </html>
  );
}
