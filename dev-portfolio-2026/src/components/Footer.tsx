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
                className="rounded-full border border-[var(--border)] px-3 py-2 text-[10px] uppercase tracking-[0.2em] transition hover:border-[var(--accent)] hover:text-[var(--text)]"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
