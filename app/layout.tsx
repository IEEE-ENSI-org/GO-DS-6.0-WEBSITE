import type { Metadata } from "next";
import { Outfit, Share_Tech_Mono } from "next/font/google";
import "./globals.css";

// Stand-in for Gilroy, the official font, until we have its files.
const primary = Outfit({ variable: "--font-primary", subsets: ["latin"] });
const mono = Share_Tech_Mono({ variable: "--font-secondary", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  title: "GO-DS 6.0 | Go Data Science Hackathon",
  description: "GO-DS 6.0, the Go Data Science hackathon by IEEE ENSI Student Branch.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${primary.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
