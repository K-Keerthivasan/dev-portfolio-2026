import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import WaterBackground from "@/components/WaterBackground";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dev Portfolio — 2026",
  description:
    "Backend and integration-focused developer portfolio featuring API work, automation, and real-world projects.",
  icons: {
    icon: "/Logo.svg",
  },
  keywords: [
    "Backend developer",
    "API integration",
    "Node.js",
    "Python",
    "Supabase",
    "Firebase",
    "Next.js",
    "Automation",
    "Portfolio",
  ],
  openGraph: {
    title: "Dev Portfolio — 2026",
    description:
      "Backend and integration-focused developer portfolio featuring API work, automation, and real-world projects.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <WaterBackground />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
