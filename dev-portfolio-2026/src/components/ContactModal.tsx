"use client";

import { useEffect } from "react";
import { K2_CONTACT_URL, K2_LINKS_URL, K2_QUOTE_URL } from "@/data/profile";

type SocialLink = {
  label: string;
  href: string;
};

type ContactModalProps = {
  isOpen: boolean;
  onClose: () => void;
  /** Kept for older call sites; enquiries now go through K2, so these are not shown. */
  email?: string;
  phone?: string;
  socials: SocialLink[];
};

/**
 * "Contact" hand-off. All new work is booked through K2 Digital Media, so this
 * dialog explains that and sends people to the studio's contact or quote form
 * instead of a form here that went nowhere.
 */
export default function ContactModal({ isOpen, onClose, socials }: ContactModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[rgba(3,5,10,0.78)] px-6 py-12 backdrop-blur-sm">
      <button
        type="button"
        aria-label="Close contact"
        onClick={onClose}
        className="absolute inset-0 cursor-default"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-title"
        className="bp-card relative w-full max-w-xl border border-[var(--line-strong)] bg-[rgba(6,10,20,0.97)] p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <p className="bp-eyebrow">
            <span className="bp-dot" aria-hidden="true" /> Available for work
          </p>
          <button type="button" onClick={onClose} className="bp-btn !min-h-[34px] !px-3">
            Close
          </button>
        </div>

        <h2 id="contact-title" className="bp-title mt-6 text-[var(--text)]">
          Book me through <span className="bp-hl">K2 Digital Media.</span>
        </h2>
        <p className="mt-4 text-sm text-[var(--muted)]">
          K2 Digital Media is my studio. Websites, UI/UX, automation and AI
          builds are all scoped, quoted and delivered through it, so that is
          the fastest way to reach me.
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <a href={K2_CONTACT_URL} target="_blank" rel="noreferrer" className="bp-btn bp-btn-primary">
            Contact K2 <span className="bp-arrow" aria-hidden="true">&#8599;</span>
          </a>
          <a href={K2_QUOTE_URL} target="_blank" rel="noreferrer" className="bp-btn">
            Get a quote
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[var(--border)] pt-6">
          <a href={K2_LINKS_URL} target="_blank" rel="noreferrer" className="bp-tag hover:text-[var(--text)]">
            All K2 links
          </a>
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="bp-tag hover:text-[var(--text)]"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
