"use client";

import { useEffect } from "react";

type SocialLink = {
  label: string;
  href: string;
};

type ContactModalProps = {
  isOpen: boolean;
  onClose: () => void;
  email: string;
  phone?: string;
  socials: SocialLink[];
};

export default function ContactModal({
  isOpen,
  onClose,
  email,
  phone,
  socials,
}: ContactModalProps) {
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
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[rgba(4,10,18,0.72)] px-6 py-12">
      <button
        type="button"
        aria-label="Close contact form"
        onClick={onClose}
        className="absolute inset-0 cursor-default"
      />
      <div
        role="dialog"
        aria-modal="true"
        className="relative w-full max-w-2xl rounded-3xl border border-[var(--border)] bg-[var(--card)] p-8 shadow-[0_24px_60px_rgba(2,8,20,0.6)]"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--accent)]">Contact</p>
            <h2 className="mt-3 text-2xl font-semibold text-[var(--text)]">Start a project</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">
              Share the scope, timeline, and goals. I will respond within 48 hours.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[var(--border)] px-4 py-2 text-xs uppercase tracking-[0.2em] text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--text)]"
          >
            Close
          </button>
        </div>

        <form className="mt-6 grid gap-4">
          <label className="grid gap-2 text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
            Name
            <input
              type="text"
              name="name"
              placeholder="Your name"
              className="rounded-xl border border-[var(--border)] bg-transparent px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            />
          </label>
          <label className="grid gap-2 text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
            Email
            <input
              type="email"
              name="email"
              placeholder="you@email.com"
              className="rounded-xl border border-[var(--border)] bg-transparent px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            />
          </label>
          <label className="grid gap-2 text-xs uppercase tracking-[0.3em] text-[var(--muted)]">
            Project details
            <textarea
              name="details"
              rows={4}
              placeholder="Tell me about your goals..."
              className="rounded-xl border border-[var(--border)] bg-transparent px-4 py-3 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            />
          </label>
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--bg)] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            Send message
          </button>
        </form>

        <div className="mt-8 grid gap-4 border-t border-[var(--border)] pt-6 text-sm text-[var(--muted)] sm:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">Email</p>
            <a href={`mailto:${email}`} className="mt-2 block text-base font-semibold text-[var(--text)]">
              {email}
            </a>
            {phone ? (
              <a href={`tel:${phone}`} className="mt-2 block text-sm text-[var(--muted)]">
                {phone}
              </a>
            ) : null}
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">Socials</p>
            <div className="mt-3 flex flex-wrap gap-3 text-xs uppercase tracking-[0.2em]">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="rounded-full border border-[var(--border)] px-3 py-2 text-[11px] text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--text)]"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
