import type { GalleryImage } from "@/lib/supabase/types";

/**
 * Captioned image grid for a project page. The caption doubles as alt text, so
 * screen readers and image search get a real description of each shot.
 * Two-up grid; an odd last image spans both columns so no tile sits alone.
 */
export default function ProjectGallery({
  title,
  images,
}: {
  title: string;
  images: GalleryImage[];
}) {
  if (images.length === 0) return null;

  return (
    <section className="mt-12" aria-label={`${title} gallery`}>
      <h2 className="text-lg font-semibold text-[var(--text)]">Gallery</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {images.map((image, index) => (
          <figure
            key={image.src}
            className={`overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--card)] ${
              index === images.length - 1 && images.length % 2 === 1
                ? "sm:col-span-2"
                : ""
            }`}
          >
            <a href={image.src} target="_blank" rel="noreferrer">
              <img
                src={image.src}
                alt={image.caption}
                loading="lazy"
                decoding="async"
                className="w-full object-cover transition duration-300 hover:scale-[1.02]"
              />
            </a>
            <figcaption className="px-4 py-3 text-sm text-[var(--muted)]">
              {image.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
