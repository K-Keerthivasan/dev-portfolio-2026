import type { GalleryImage } from "@/lib/supabase/types";

/** A screenshot in a minimal browser window. Tall captures scroll on hover. */
export function BrowserFrame({ image, url }: { image: GalleryImage; url?: string }) {
  return (
    <figure className="bp-browser">
      <div className="bp-browser-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        {url ? <span className="bp-browser-url">{url}</span> : null}
      </div>
      <div className="bp-browser-view">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image.src} alt={image.caption} loading="lazy" />
      </div>
    </figure>
  );
}

/** A mobile screenshot in a phone outline. */
export function PhoneFrame({ image }: { image: GalleryImage }) {
  return (
    <figure className="bp-phone">
      <div className="bp-phone-view">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image.src} alt={image.caption} loading="lazy" />
      </div>
    </figure>
  );
}

/** Picks a desktop shot and (if there is one) a phone shot from a gallery. */
export function pickFrames(gallery: GalleryImage[], thumbnail: string | null) {
  const desktop =
    gallery.find((img) => !/mobile/i.test(img.src)) ??
    (thumbnail ? { src: thumbnail, caption: "Project screenshot" } : null);
  const phone = gallery.find((img) => /mobile/i.test(img.src)) ?? null;
  return { desktop, phone };
}
