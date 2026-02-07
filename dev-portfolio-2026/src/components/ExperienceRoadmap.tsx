"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";

type RoadmapNode = {
  title: string;
  subtitle: string;
  date: string;
  points: string[];
};

type ExperienceRoadmapProps = {
  nodes: RoadmapNode[];
};

export default function ExperienceRoadmap({ nodes }: ExperienceRoadmapProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const updateActive = useMemo(() => {
    return () => {
      const center = window.innerHeight * 0.45;
      let closest = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      itemRefs.current.forEach((el, index) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const distance = Math.abs(rect.top + rect.height / 2 - center);
        if (distance < closestDistance) {
          closestDistance = distance;
          closest = index;
        }
      });

      setActiveIndex(closest);
    };
  }, []);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        updateActive();
        ticking = false;
      });
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [updateActive]);

  return (
    <div className="relative mt-8">
      <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[var(--border)]" />
      <div className="grid gap-10">
        {nodes.map((node, index) => {
          const isActive = index === activeIndex;
          const side = index % 2 === 0 ? "justify-start" : "justify-end";
          const align = index % 2 === 0 ? "text-left" : "text-right";
          const dotOffset = index % 2 === 0 ? "-left-2" : "-right-2";

          return (
            <div
              key={`${node.title}-${node.date}`}
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              className={`relative flex ${side}`}
            >
              <div className={`absolute top-6 ${dotOffset} h-4 w-4 rounded-full border border-[var(--accent)] bg-[var(--card)] shadow-[0_0_18px_rgba(79,140,255,0.6)]`} />
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className={`group w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--card)] p-6 transition ${
                  isActive ? "shadow-[0_20px_45px_rgba(2,8,20,0.55)]" : "opacity-80"
                }`}
                onMouseEnter={() => setActiveIndex(index)}
              >
                <div className={`flex flex-col gap-2 ${align}`}>
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-lg font-semibold text-[var(--text)]">{node.title}</h3>
                    <span className="text-xs uppercase tracking-[0.3em] text-[var(--muted)]">{node.date}</span>
                  </div>
                </div>
                <div className="mt-0 grid max-h-0 gap-3 overflow-hidden text-sm text-[var(--muted)] opacity-0 transition-all duration-200 group-hover:mt-4 group-hover:max-h-96 group-hover:opacity-100 group-focus-within:mt-4 group-focus-within:max-h-96 group-focus-within:opacity-100">
                  <p className="text-sm text-[var(--accent)]">{node.subtitle}</p>
                  <ul className="grid gap-2">
                    {node.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
