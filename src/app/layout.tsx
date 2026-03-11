import type { Metadata, Viewport } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "RAHU | Business Growth Ecosystem",
  description:
    "RAHU (Rapid Access Hub for Unified Growth) is a next-generation business growth ecosystem designed for entrepreneurs, startups, and companies who want predictable sales growth, powerful networking, and global business exposure.",
  icons: {
    icon: "/rahu-logo.png",
    apple: "/rahu-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable} overflow-x-hidden`} suppressHydrationWarning>
      <body className="font-sans min-h-screen flex flex-col overflow-x-hidden bg-dark text-white" suppressHydrationWarning>
        <Header />
        <main className="flex-1 min-h-0 w-full">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
