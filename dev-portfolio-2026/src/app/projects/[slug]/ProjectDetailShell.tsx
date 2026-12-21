"use client";

import { useState, type ReactNode } from "react";
import TopNav from "@/components/TopNav";
import Footer from "@/components/Footer";
import ContactModal from "@/components/ContactModal";
import { profile } from "@/data/profile";

/**
 * Client chrome for the project detail route: nav, footer, and the contact
 * modal. The body content is server-rendered and passed in as children.
 */
export default function ProjectDetailShell({
  children,
}: {
  children: ReactNode;
}) {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const sections = [
    { id: "home", label: "Home", href: "/", track: false },
    { id: "about", label: "About", href: "/about", track: false },
    { id: "projects", label: "Projects", href: "/projects", track: false },
    { id: "ui-ux", label: "UI/UX", href: "/ui-ux", track: false },
    {
      id: "contact",
      label: "Contact",
      onClick: () => setIsContactOpen(true),
      track: false,
    },
  ];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <TopNav
        brand={profile.name}
        sections={sections}
        socials={profile.socials}
        baseHref="/projects"
      />
      {children}
      <Footer
        name={profile.name}
        location={profile.location}
        email={profile.email}
        phone={profile.phone}
        socials={profile.socials}
      />
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        email={profile.email}
        phone={profile.phone}
        socials={profile.socials}
      />
    </div>
  );
}
