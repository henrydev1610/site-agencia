import type { Metadata } from "next";
import { Anton, Inter, Teko } from "next/font/google";
import { ScrollAnimations } from "@/components/ScrollAnimations";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap"
});

const anton = Anton({
  subsets: ["latin"],
  variable: "--font-headline",
  weight: "400",
  display: "swap"
});

const display = Teko({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700"],
  display: "swap"
});

export const metadata: Metadata = {
  title: "Premium Portfolio",
  description: "Portfolio autoral com direcao editorial brutalista, motion premium e performance maxima."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${anton.variable} ${display.variable}`}>
      <body className="antialiased">
        <SmoothScrollProvider />
        <ScrollAnimations />
        {children}
      </body>
    </html>
  );
}
