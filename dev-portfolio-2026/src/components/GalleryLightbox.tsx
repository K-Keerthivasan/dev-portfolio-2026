"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ChevronLeft,
  ChevronRight,
  GalleryHorizontal,
  LayoutGrid,
  Rows3,
  X,
} from "lucide-react";
import type { GalleryImage } from "@/lib/supabase/types";

type View = "slides" | "scroll" | "grid";

const VIEWS: { id: View; label: string; Icon: typeof Rows3 }[] = [
  { id: "slides", label: "Slides", Icon: GalleryHorizontal },
  { id: "scroll", label: "Scroll", Icon: Rows3 },
  { id: "grid", label: "Grid", Icon: LayoutGrid },
];

/** Copies of the set rendered at first in scroll view, and the most it grows to. */
const START_LOOPS = 2;
const MAX_LOOPS = 40;

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Full-screen viewer for a project's gallery, matching the film portfolio's:
 * - Slides: a looping carousel with arrows, dots and left/right keys.
 * - Scroll: every image stacked in wireframe frames. Near the bottom another
 *   copy of the set is appended, so the feed never runs out (infinite scroll).
 * - Grid: a wireframe contact sheet; clicking a tile opens it in Slides.
 */
export default function GalleryLightbox({
  title,
  images,
  startIndex,
  onClose,
}: {
  title: string;
  images: GalleryImage[];
  startIndex: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(startIndex);
  const [view, setView] = useState<View>("slides");
  const [loops, setLoops] = useState(START_LOOPS);
  const feedRef = useRef<HTMLDivElement>(null);
  const count = images.length;

  const go = useCallback(
    (delta: number) => setIndex((current) => (current + delta + count) % count),
    [count]
  );

  const openSlide = (itemIndex: number) => {
    setIndex(itemIndex);
    setView("slides");
  };

  const switchView = (next: View) => {
    setView(next);
    setLoops(START_LOOPS);
  };

  const onFeedScroll = () => {
    const feed = feedRef.current;
    if (!feed || loops >= MAX_LOOPS) return;
    if (feed.scrollTop + feed.clientHeight > feed.scrollHeight - feed.clientHeight * 1.5) {
      setLoops((current) => Math.min(current + 1, MAX_LOOPS));
    }
  };

  // Escape closes, arrows step through Slides, and the page behind stays put.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (view !== "slides") return;
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [go, onClose, view]);

  // Scroll view: the caption follows whichever frame is in the middle.
  useEffect(() => {
    const feed = feedRef.current;
    if (view !== "scroll" || !feed) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIndex(Number((entry.target as HTMLElement).dataset.index));
          }
        }
      },
      { root: feed, rootMargin: "-45% 0px -45% 0px" }
    );
    feed.querySelectorAll<HTMLElement>("[data-index]").forEach((frame) => observer.observe(frame));
    return () => observer.disconnect();
  }, [view, loops]);

  // Scroll view opens on the image that was showing.
  useEffect(() => {
    if (view !== "scroll") return;
    feedRef.current
      ?.querySelector<HTMLElement>(`[data-index="${index}"]`)
      ?.scrollIntoView({ block: "start" });
    // Only when the view opens, not every time the caption index changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view]);

  const current = images[index];

  return createPortal(
    <div className="bp-lb" role="dialog" aria-modal="true" aria-label={`${title} gallery`}>
      <button type="button" className="bp-lb-backdrop" onClick={onClose} aria-label="Close" tabIndex={-1} />

      <div className="bp-lb-panel">
        <button type="button" className="bp-lb-close" onClick={onClose} aria-label="Close gallery">
          <X size={18} aria-hidden="true" />
        </button>

        {view === "scroll" ? (
          <div ref={feedRef} className="bp-lb-feed" onScroll={onFeedScroll} data-lenis-prevent>
            {Array.from({ length: loops }, (_, loop) => (
              <div key={loop} className="bp-lb-loop">
                {loop > 0 ? (
                  <p className="bp-lb-divider">
                    <span>Loop {loop + 1}</span> Back to the first image
                  </p>
                ) : null}
                {images.map((image, itemIndex) => (
                  <figure key={`${loop}-${itemIndex}`} className="bp-lb-wire" data-index={itemIndex}>
                    <figcaption className="bp-lb-wire-head">
                      <span className="bp-lb-label">
                        {pad(itemIndex + 1)} / {pad(count)}
                      </span>
                      <span className="bp-lb-wire-caption">{image.caption}</span>
                    </figcaption>
                    <button
                      type="button"
                      className="bp-lb-wire-body"
                      onClick={() => openSlide(itemIndex)}
                      aria-label={`Open ${image.caption} in slides`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={image.src} alt={image.caption} loading="lazy" decoding="async" />
                    </button>
                  </figure>
                ))}
              </div>
            ))}
            {loops >= MAX_LOOPS ? <p className="bp-lb-divider">End of the feed</p> : null}
          </div>
        ) : view === "grid" ? (
          <div className="bp-lb-sheet" data-lenis-prevent>
            {images.map((image, itemIndex) => (
              <button
                key={`${image.src}-${itemIndex}`}
                type="button"
                className="bp-lb-tile"
                aria-current={itemIndex === index}
                onClick={() => openSlide(itemIndex)}
                aria-label={`Open ${image.caption}`}
              >
                <span className="bp-lb-label">{pad(itemIndex + 1)}</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image.src} alt="" loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        ) : (
          <div className="bp-lb-stage">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={current.src} src={current.src} alt={current.caption} />
            {count > 1 ? (
              <>
                <button type="button" className="bp-lb-nav prev" onClick={() => go(-1)} aria-label="Previous image">
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button type="button" className="bp-lb-nav next" onClick={() => go(1)} aria-label="Next image">
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </>
            ) : null}
          </div>
        )}

        <div className="bp-lb-bar">
          {count > 1 ? (
            <div className="bp-lb-views" role="group" aria-label="View">
              {VIEWS.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  className="bp-lb-view"
                  aria-pressed={view === id}
                  onClick={() => switchView(id)}
                >
                  <Icon size={14} aria-hidden="true" />
                  {label}
                </button>
              ))}
            </div>
          ) : null}
          <p className="bp-lb-caption">{current.caption}</p>
          <span className="bp-lb-counter">
            {pad(index + 1)} / {pad(count)}
          </span>
        </div>
      </div>
    </div>,
    document.body
  );
}
