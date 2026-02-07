"use client";

import { motion } from "framer-motion";
import type { SocialLink } from "@/data/profile";

type FooterProps = {
  name: string;
  location: string;
  email: string;
  phone?: string;
  socials: SocialLink[];
};

const iconPaths: Record<string, string> = {
  github:
    "M12 2c5.52 0 10 4.58 10 10.22 0 4.5-2.87 8.3-6.84 9.66-.5.1-.68-.22-.68-.49 0-.34.02-1.46.02-2.65 0-.9-.3-1.5-.66-1.8 2.24-.26 4.6-1.12 4.6-5.02 0-1.12-.38-2.02-1-2.74.1-.26.44-1.32-.1-2.74 0 0-.82-.27-2.72 1.05-.8-.22-1.66-.34-2.52-.34s-1.72.12-2.52.34c-1.9-1.32-2.72-1.05-2.72-1.05-.54 1.42-.2 2.48-.1 2.74-.62.72-1 1.62-1 2.74 0 3.88 2.34 4.76 4.56 5.04-.3.26-.58.7-.66 1.36-.6.28-2.14.78-3.08-.92-.2-.34-.74-1.18-1.52-1.2-.84-.02-.34.48 0 .7.4.26.88 1.24 1 1.58.22.66.98 1.92 3.54 1.34 0 .94.02 1.8.02 2.06 0 .27-.18.58-.68.49C4.87 20.52 2 16.72 2 12.22 2 6.58 6.48 2 12 2z",
  linkedin:
    "M5.64 3.5a2.14 2.14 0 1 1 0 4.28 2.14 2.14 0 0 1 0-4.28zM3.9 8.5h3.48v11.6H3.9V8.5zm5.58 0h3.34v1.58h.04c.46-.88 1.58-1.8 3.26-1.8 3.48 0 4.12 2.3 4.12 5.3v6.52h-3.48v-5.78c0-1.38-.02-3.16-1.92-3.16-1.92 0-2.22 1.5-2.22 3.06v5.88H9.48V8.5z",
  dribbble:
    "M12 2c5.52 0 10 4.48 10 10s-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2zm6.96 5.26a8.38 8.38 0 0 0-4.2-2.36 28.9 28.9 0 0 1 1.36 3.06c1.06-.42 2.04-.66 2.84-.7zm1.1 4.62a8.66 8.66 0 0 0-3.2.24c.34 1 .64 2.12.88 3.36a8.15 8.15 0 0 0 2.32-3.6zm-5.6-5.14a26.9 26.9 0 0 0-1.48-3.16 8.22 8.22 0 0 0-5.34 1.48 25.9 25.9 0 0 1 6.82 1.68zm-7.98 2.72a8.12 8.12 0 0 0-.86 3.3c0 .3.02.6.06.9a26.92 26.92 0 0 1 6.68-1.52c-.24-.66-.5-1.3-.76-1.9a25.18 25.18 0 0 0-5.12-.78zm2.24 7.1a8.18 8.18 0 0 0 3.28 1.4 24.46 24.46 0 0 0-.1-4.36 25.78 25.78 0 0 0-3.18 2.96zm5.9 1.38a8.14 8.14 0 0 0 3.06-2.2 25.1 25.1 0 0 0-2.52-1.04c.2 1.18.34 2.28.46 3.24zm-.82-4.84a23.3 23.3 0 0 0-.66-2.12 24.7 24.7 0 0 0-5.8 1.34 23 23 0 0 0 1.34 4.66 23.36 23.36 0 0 1 5.12-3.88z",
};

function SocialIcon({ label }: { label: string }) {
  const key = label.toLowerCase();
  const path = iconPaths[key];
  if (!path) {
    return (
      <span className="inline-flex h-4 w-4 items-center justify-center rounded-full border border-[var(--border)] text-[10px]">
        {label.slice(0, 1)}
      </span>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4">
      <path fill="currentColor" d={path} />
    </svg>
  );
}

export default function Footer({ name, location, email, phone, socials }: FooterProps) {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="border-t border-[var(--border)] py-12 text-sm text-[var(--muted)]"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 md:grid-cols-[1.2fr_0.8fr_1fr] md:px-10">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-[var(--accent)]">Let&apos;s build</p>
          <h3 className="mt-3 text-lg font-semibold text-[var(--text)]">{name}</h3>
          <p className="mt-2 text-sm text-[var(--muted)]">
            Digital product work with high-performance execution and clean, focused delivery.
          </p>
          <p className="mt-4 text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
            {location}
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">Quick Links</p>
          <div className="mt-4 grid gap-2 text-[11px] uppercase tracking-[0.25em]">
            <a href="/" className="hover:text-[var(--text)]">Home</a>
            <a href="/about" className="hover:text-[var(--text)]">About</a>
            <a href="/projects" className="hover:text-[var(--text)]">Projects</a>
            <a href="https://www.k2digitalmedia.ca/" className="hover:text-[var(--text)]">
              K2 Digital Media
            </a>
            <a href={`mailto:${email}`} className="hover:text-[var(--text)]">Contact</a>
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">Contact</p>
          <div className="mt-4 flex flex-col gap-2">
            <a
              href={`mailto:${email}`}
              className="text-sm font-semibold text-[var(--text)] hover:text-[var(--accent-2)]"
            >
              {email}
            </a>
            {phone ? (
              <a href={`tel:${phone}`} className="text-sm text-[var(--muted)] hover:text-[var(--text)]">
                {phone}
              </a>
            ) : null}
          </div>
          <div className="mt-5 flex flex-wrap gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[rgba(10,16,26,0.6)] text-sm transition hover:-translate-y-0.5 hover:border-[var(--accent)] hover:text-[var(--text)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <SocialIcon label={social.label} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
