import type { Metadata } from "next";

// The About page is a client component, so its metadata lives in this layout.
export const metadata: Metadata = {
  title: "About",
  description:
    "Experience, toolkit and resume of Keerthivasan: web developer, automation builder and UI/UX designer.",
  alternates: { canonical: "/about" },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
