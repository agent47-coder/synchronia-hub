import type { Metadata } from "next";
import { Geist, Geist_Mono, Pacifico } from "next/font/google";
import "./globals.css";
import ConsoleLogger from "@/components/ConsoleLogger";

const pacifico = Pacifico({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-pacifico',
})

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Synchronia Labs AI - Intelligence Artificielle Alger",
  description: "Expert en intelligence artificielle basé à Alger avec une portée internationale. Solutions IA innovantes pour transformer votre entreprise.",
  keywords: "intelligence artificielle, IA, Alger, Algérie, machine learning, consultation IA, Ana AI",
  authors: [{ name: "Synchronia Labs" }],
  creator: "Synchronia Labs",
  publisher: "Synchronia Labs",
  robots: "index, follow",
  openGraph: {
    title: "Synchronia Labs AI - Intelligence Artificielle",
    description: "Solutions IA innovantes développées à Alger pour le monde entier",
    url: "https://synchronia-labs.ai",
    siteName: "Synchronia Labs",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Synchronia Labs AI",
    description: "Solutions IA innovantes développées à Alger",
  },
};

export const viewport = {
  themeColor: "#00ff87",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning={true}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${pacifico.variable} antialiased bg-[#0a0f0a] text-white min-h-screen`}
        suppressHydrationWarning={true}
      >
        <ConsoleLogger />
        {children}
      </body>
    </html>
  );
}