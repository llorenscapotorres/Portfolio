import type { Metadata } from "next";
import { Schibsted_Grotesk, STIX_Two_Text } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
});

// The typeface of maths journals. Reserved for one word: "Why?".
const stix = STIX_Two_Text({
  variable: "--font-stix",
  subsets: ["latin"],
  style: "italic",
});

export const metadata: Metadata = {
  title: `${site.name}, ${site.role}`,
  description:
    "AI engineer and mathematician. Agents, orchestration, harnesses, skills, evaluations and CI/CD, and low-level work in C and assembly.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${schibsted.variable} ${stix.variable} antialiased`}>
      <body className="bg-paper font-sans leading-relaxed text-ink">{children}</body>
    </html>
  );
}
