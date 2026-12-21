import type { Metadata } from "next";
import { Geist, Geist_Mono, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
// UI system v2 ("blueprint") sits on top of the original globals.
import "./system.css";
import WaterBackground from "@/components/WaterBackground";
import {
  OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from "@/lib/site";
import { profile } from "@/data/profile";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Display face for headings and a mono for labels, spec rows and code-like UI.
const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  // LEARNING NOTE: metadataBase turns relative URLs (canonical, OG images)
  // into absolute ones, which crawlers and social previews require.
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  alternates: { canonical: "/" },
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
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
    "Web developer",
    "UI/UX designer",
    "Brand design",
    "Design systems",
    "Portfolio",
  ],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_CA",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Keerthivasan: web developer, UI/UX and brand design portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: SITE_TITLE,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
    },
    {
      "@type": "Person",
      name: profile.name,
      url: SITE_URL,
      image: `${SITE_URL}${OG_IMAGE}`,
      jobTitle: "Web Developer and UI/UX Designer",
      worksFor: { "@type": "Organization", name: "K2 Digital Media", url: "https://k2digitalmedia.ca/" },
      sameAs: [
        "https://github.com/K-Keerthivasan",
        "https://linkedin.com/in/kkvasan/",
        "https://film.kkvasan.ca",
        "https://k2digitalmedia.ca/",
      ],
      knowsAbout: ["Next.js", "Automation", "DevOps", "UI/UX design", "Brand design", "Supabase"],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${display.variable} ${mono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <WaterBackground />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
