"use client";

import { useState } from "react";
import { profile } from "@/data/profile";

/**
 * Profile photo with a built-in placeholder.
 *
 * Drop an image at the path in `profile.photo.src` (default /public/profile-photo.jpg)
 * and it appears automatically. Until then — or if the file 404s — this renders
 * a labelled placeholder rather than a broken image.
 */
export default function ProfilePhoto({
  className = "",
  rounded = "rounded-3xl",
}: {
  className?: string;
  rounded?: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden border border-[var(--border)] bg-[var(--card)] ${rounded} ${className}`}
    >
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[linear-gradient(135deg,_rgba(79,140,255,0.18),_transparent_70%)] p-6 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-dashed border-[var(--accent)]/50 text-xl font-semibold text-[var(--accent)]">
            {profile.name.slice(0, 1)}
          </span>
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">
            Add your photo
          </p>
          <p className="max-w-[16rem] text-[0.7rem] leading-relaxed text-[var(--muted)]/80">
            Save an image to{" "}
            <code className="text-[var(--accent)]">
              public{profile.photo.src}
            </code>
          </p>
        </div>
      ) : (
        <img
          src={profile.photo.src}
          alt={profile.photo.alt}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      )}
      <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5" />
    </div>
  );
}
