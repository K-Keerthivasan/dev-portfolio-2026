"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Expand, Maximize, Minus, Plus, X } from "lucide-react";
import type { GalleryImage } from "@/lib/supabase/types";

/*
 * DesignCanvas: a Figma-style infinite canvas for a case study's screens.
 *
 * Every gallery image becomes a frame on a dotted canvas. A page's desktop and
 * mobile captures sit side by side (paired by file name: "-desktop" / "-mobile"),
 * with prototype-style connectors between them, and the canvas can be panned
 * and zoomed without limit.
 *
 * Controls
 *   Inline:     drag to pan, Ctrl/⌘ + wheel (or pinch) to zoom. A plain wheel
 *               scrolls the page, so the canvas never traps the visitor.
 *   Expanded:   full screen; the wheel pans like Figma, Ctrl/⌘ + wheel zooms.
 *   Keys:       + / − zoom, 0 fits, Esc closes the expanded view.
 *
 * LEARNING NOTE: the canvas is one div moved with transform: translate() scale().
 * "view" holds that translate and scale; the dotted grid is a background on
 * the viewport whose position and size follow the same numbers, so it seems
 * to stretch forever.
 */

type Frame = GalleryImage & { x: number; y: number; w: number; h: number; kind: "desktop" | "mobile" };
type View = { x: number; y: number; z: number };
type Link = { from: Frame; to: Frame; label: string; dashed: boolean };

const MIN_Z = 0.03;
const MAX_Z = 3;
const PAIR_GAP = 120;
const GROUP_GAP = 360;

const isMobile = (src: string) => /mobile|phone/i.test(src);
const pageKey = (src: string) => src.replace(/[-_](desktop|mobile|phone)(?=\.\w+$)/i, "");

/** Lay frames out left to right; a desktop and its mobile twin share a group. */
function layout(images: GalleryImage[], sizes: Record<string, { w: number; h: number }>) {
  const frames: Frame[] = [];
  const links: Link[] = [];
  const groups: GalleryImage[][] = [];
  const index = new Map<string, number>();
  images.forEach((img) => {
    const key = pageKey(img.src);
    if (index.has(key)) groups[index.get(key)!].push(img);
    else {
      index.set(key, groups.length);
      groups.push([img]);
    }
  });

  let x = 0;
  let prevGroupLast: Frame | null = null;
  groups.forEach((group) => {
    // Desktop first, then mobile.
    const ordered = [...group].sort((a, b) => Number(isMobile(a.src)) - Number(isMobile(b.src)));
    let groupFirst: Frame | null = null;
    let prev: Frame | null = null;
    ordered.forEach((img) => {
      const kind = isMobile(img.src) ? "mobile" : "desktop";
      const size = sizes[img.src] ?? (kind === "mobile" ? { w: 390, h: 844 } : { w: 1440, h: 900 });
      const frame: Frame = { ...img, kind, x, y: 0, w: size.w, h: size.h };
      frames.push(frame);
      if (prev) links.push({ from: prev, to: frame, label: "Responsive", dashed: true });
      if (!groupFirst) groupFirst = frame;
      prev = frame;
      x += size.w + PAIR_GAP;
    });
    if (prevGroupLast && groupFirst) links.push({ from: prevGroupLast, to: groupFirst, label: "Next screen", dashed: false });
    prevGroupLast = prev;
    x += GROUP_GAP - PAIR_GAP;
  });
  const width = Math.max(1, x - GROUP_GAP);
  const height = Math.max(1, ...frames.map((f) => f.h));
  return { frames, links, width, height };
}

function fitView(width: number, height: number, vw: number, vh: number): View {
  const pad = 56;
  const z = Math.min(MAX_Z, Math.max(MIN_Z, Math.min((vw - pad * 2) / width, (vh - pad * 2 - 40) / height)));
  return { z, x: (vw - width * z) / 2, y: Math.max(pad + 24, (vh - height * z) / 2) };
}

type CanvasProps = {
  images: GalleryImage[];
  title: string;
};

export default function DesignCanvas({ images, title }: CanvasProps) {
  const [expanded, setExpanded] = useState(false);
  return (
    <>
      <CanvasSurface images={images} title={title} mode="inline" onExpand={() => setExpanded(true)} />
      {expanded &&
        createPortal(
          <div className="dc-overlay" role="dialog" aria-modal="true" aria-label={`${title}, design canvas`}>
            <CanvasSurface images={images} title={title} mode="full" onClose={() => setExpanded(false)} />
          </div>,
          document.body
        )}
    </>
  );
}

function CanvasSurface({
  images,
  title,
  mode,
  onExpand,
  onClose,
}: CanvasProps & { mode: "inline" | "full"; onExpand?: () => void; onClose?: () => void }) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [sizes, setSizes] = useState<Record<string, { w: number; h: number }>>({});
  const [view, setView] = useState<View>({ x: 40, y: 80, z: 0.2 });
  const [selected, setSelected] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ dist: number; z: number } | null>(null);
  const fitted = useRef(false);

  const { frames, links, width, height } = useMemo(() => layout(images, sizes), [images, sizes]);

  // Read each screenshot's real size so frames keep their true proportions.
  useEffect(() => {
    let alive = true;
    images.forEach((img) => {
      const probe = new Image();
      probe.onload = () => {
        if (!alive) return;
        setSizes((prev) => ({ ...prev, [img.src]: { w: probe.naturalWidth, h: probe.naturalHeight } }));
      };
      probe.src = img.src;
    });
    return () => {
      alive = false;
    };
  }, [images]);

  const fit = useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    setView(fitView(width, height, el.clientWidth, el.clientHeight));
  }, [width, height]);

  // Fit once all sizes are known (and again when the layout changes size).
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const ready = Object.keys(sizes).length >= images.length;
    if (!ready && fitted.current) return;
    const frame = requestAnimationFrame(() => {
      setView(fitView(width, height, el.clientWidth, el.clientHeight));
      if (ready) fitted.current = true;
    });
    return () => cancelAnimationFrame(frame);
  }, [sizes, images.length, width, height]);

  const zoomAt = useCallback((factor: number, cx: number, cy: number) => {
    setView((v) => {
      const z = Math.min(MAX_Z, Math.max(MIN_Z, v.z * factor));
      const k = z / v.z;
      return { z, x: cx - (cx - v.x) * k, y: cy - (cy - v.y) * k };
    });
  }, []);

  const zoomCenter = useCallback(
    (factor: number) => {
      const el = viewportRef.current;
      if (!el) return;
      zoomAt(factor, el.clientWidth / 2, el.clientHeight / 2);
    },
    [zoomAt]
  );

  // Wheel needs { passive: false } to call preventDefault, so it is bound by hand.
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const onWheel = (event: WheelEvent) => {
      const zooming = event.ctrlKey || event.metaKey;
      if (!zooming && mode === "inline") return; // let the page scroll
      event.preventDefault();
      const rect = el.getBoundingClientRect();
      if (zooming) {
        zoomAt(Math.exp(-event.deltaY * 0.0022), event.clientX - rect.left, event.clientY - rect.top);
      } else {
        setView((v) => ({ ...v, x: v.x - event.deltaX, y: v.y - event.deltaY }));
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [mode, zoomAt]);

  useEffect(() => {
    if (mode !== "full") return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose?.();
      else if (event.key === "+" || event.key === "=") zoomCenter(1.25);
      else if (event.key === "-") zoomCenter(0.8);
      else if (event.key === "0") fit();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [mode, onClose, zoomCenter, fit]);

  const onPointerDown = (event: React.PointerEvent) => {
    if ((event.target as HTMLElement).closest("button")) return;
    viewportRef.current?.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      pinch.current = { dist: Math.hypot(a.x - b.x, a.y - b.y), z: view.z };
    }
    setDragging(true);
  };

  const onPointerMove = (event: React.PointerEvent) => {
    const last = pointers.current.get(event.pointerId);
    if (!last) return;
    const now = { x: event.clientX, y: event.clientY };
    pointers.current.set(event.pointerId, now);
    if (pointers.current.size === 2 && pinch.current) {
      const [a, b] = [...pointers.current.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      const rect = viewportRef.current!.getBoundingClientRect();
      const target = Math.min(MAX_Z, Math.max(MIN_Z, (pinch.current.z * dist) / pinch.current.dist));
      zoomAt(target / view.z, (a.x + b.x) / 2 - rect.left, (a.y + b.y) / 2 - rect.top);
      return;
    }
    setView((v) => ({ ...v, x: v.x + now.x - last.x, y: v.y + now.y - last.y }));
  };

  const onPointerUp = (event: React.PointerEvent) => {
    pointers.current.delete(event.pointerId);
    if (pointers.current.size < 2) pinch.current = null;
    if (pointers.current.size === 0) setDragging(false);
  };

  const grid = 24 * view.z;
  const big = 120 * view.z;

  return (
    <div className={`dc dc-${mode}`}>
      <div className="dc-toolbar">
        <span className="dc-file">
          <i aria-hidden="true" /> {title}
          <small>{frames.length} frames</small>
        </span>
        <span className="dc-hint">
          {mode === "inline" ? "Drag to pan · Ctrl/⌘ + scroll to zoom" : "Scroll to pan · Ctrl/⌘ + scroll to zoom · Esc to close"}
        </span>
        <div className="dc-tools">
          <button type="button" onClick={() => zoomCenter(0.8)} aria-label="Zoom out">
            <Minus size={14} aria-hidden="true" />
          </button>
          <output className="dc-zoom" aria-label="Zoom level">
            {Math.round(view.z * 100)}%
          </output>
          <button type="button" onClick={() => zoomCenter(1.25)} aria-label="Zoom in">
            <Plus size={14} aria-hidden="true" />
          </button>
          <button type="button" onClick={fit} aria-label="Zoom to fit">
            <Maximize size={14} aria-hidden="true" />
          </button>
          {mode === "inline" ? (
            <button type="button" onClick={onExpand} aria-label="Open full screen">
              <Expand size={14} aria-hidden="true" />
            </button>
          ) : (
            <button type="button" onClick={onClose} aria-label="Close canvas">
              <X size={14} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div
        ref={viewportRef}
        className={`dc-viewport ${dragging ? "is-dragging" : ""}`}
        style={{
          backgroundSize: `${big}px ${big}px, ${big}px ${big}px, ${grid}px ${grid}px`,
          backgroundPosition: `${view.x}px ${view.y}px, ${view.x}px ${view.y}px, ${view.x}px ${view.y}px`,
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDoubleClick={(event) => {
          const rect = viewportRef.current!.getBoundingClientRect();
          zoomAt(1.6, event.clientX - rect.left, event.clientY - rect.top);
        }}
      >
        <div
          className="dc-world"
          style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.z})` }}
        >
          <svg className="dc-links" width={width} height={height} aria-hidden="true">
            <defs>
              <marker id="dc-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
              </marker>
            </defs>
            {links.map((link) => {
              const x1 = link.from.x + link.from.w;
              const y1 = Math.min(link.from.h, 260);
              const x2 = link.to.x;
              const y2 = Math.min(link.to.h, 260);
              const mid = (x1 + x2) / 2;
              return (
                <g key={`${link.from.src}-${link.to.src}`} className={link.dashed ? "is-dashed" : ""}>
                  <path
                    d={`M ${x1} ${y1} C ${mid} ${y1}, ${mid} ${y2}, ${x2} ${y2}`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={3 / Math.max(view.z, 0.15)}
                    strokeDasharray={link.dashed ? `${12 / Math.max(view.z, 0.15)} ${9 / Math.max(view.z, 0.15)}` : undefined}
                    markerEnd="url(#dc-arrow)"
                  />
                  {view.z >= 0.3 && !link.dashed ? (
                  <text
                    x={mid}
                    y={Math.min(y1, y2) - 18 / Math.max(view.z, 0.15)}
                    textAnchor="middle"
                    fontSize={13 / Math.max(view.z, 0.15)}
                  >
                    {link.label}
                  </text>
                  ) : null}
                </g>
              );
            })}
          </svg>

          {frames.map((frame, i) => (
            <figure
              key={frame.src}
              className={`dc-frame is-${frame.kind} ${selected === frame.src ? "is-selected" : ""}`}
              style={{ left: frame.x, top: frame.y, width: frame.w, height: frame.h }}
              onClick={() => setSelected(frame.src)}
            >
              {/* Label stays ~12px on screen at any zoom, like Figma's frame names. */}
              <figcaption style={{ fontSize: 12 / Math.max(view.z, 0.12) }}>
                <b>{String(i + 1).padStart(2, "0")}</b> {frame.caption}
                {view.z >= 0.25 ? (
                  <span>
                    {frame.w} × {frame.h}
                  </span>
                ) : null}
              </figcaption>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={frame.src} alt={frame.caption} draggable={false} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
