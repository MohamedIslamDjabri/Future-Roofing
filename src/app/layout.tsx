import type { Metadata } from "next";
import { Instrument_Sans, Red_Hat_Mono, Red_Hat_Text } from "next/font/google";
import "./globals.css";
import { siteMetadata } from "@/Constants/data";
import { Header } from "@/Components/Layout/Header";
import { Footer } from "@/Components/Layout/Footer";
import { MotionProvider } from "@/Components/Layout/MotionProvider";
import { PageTransition } from "@/Components/Layout/PageTransition";
import { FloatingAssistant } from "@/Components/AI/FloatingAssistant";

const redHatText = Red_Hat_Text({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-red-hat-text",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const redHatMono = Red_Hat_Mono({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--font-red-hat-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.baseUrl),
  title: siteMetadata.home.title,
  description: siteMetadata.home.description,
  openGraph: {
    title: siteMetadata.home.title,
    description: siteMetadata.home.description,
    type: "website",
    locale: siteMetadata.locale,
    siteName: siteMetadata.siteName,
  },
  twitter: {
    card: "summary_large_image",
    title: siteMetadata.home.title,
    description: siteMetadata.home.description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-GB"
      suppressHydrationWarning
      className={`${redHatText.variable} ${instrumentSans.variable} ${redHatMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="font-body bg-surface text-ink antialiased selection:bg-accent selection:text-white flex flex-col min-h-screen overflow-x-hidden"
      >
        <MotionProvider>
          <Header />
          <main className="flex-1 flex flex-col">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
          <FloatingAssistant />
        </MotionProvider>
      </body>
    </html>
  );
}
