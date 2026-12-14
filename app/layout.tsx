import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const landingSans = Inter_Tight({
  variable: "--ff-landing-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const landingMono = JetBrains_Mono({
  variable: "--ff-landing-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Lantern: your codebase, with the lights on",
  description:
    "Lantern answers questions about a codebase and cites the exact file and line behind every claim. The files that matter light up on the map.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${landingSans.variable} ${landingMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
