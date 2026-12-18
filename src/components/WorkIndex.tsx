"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { projects, type Category } from "@/content/site";
import { Reveal } from "./Reveal";
import { SiteHeader } from "./SiteHeader";

type Filter = "All" | Category;
const FILTERS: Filter[] = ["All", "Brand", "Product"];

function FilterTabs({ value, onChange, id }: { value: Filter; onChange: (f: Filter) => void; id: string }) {
  return (
    <div role="group" aria-label="Filter work by discipline" className="flex items-center gap-5">
      {FILTERS.map((f) => {
        const count = f === "All" ? projects.length : projects.filter((p) => p.category === f).length;
        const active = value === f;
        return (
          <button
            key={f}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(f)}
            className={`relative py-1 font-mono text-small uppercase tracking-[0.02em] transition-colors ${
              active ? "text-ink" : "text-muted hover:text-ink"
            }`}
          >
            {f}
            <sup className="ml-0.5 text-[0.6rem] tabular-nums">{count}</sup>
            {active && (
              <motion.span
                layoutId={`filter-${id}`}
                className="absolute inset-x-0 -bottom-px h-px bg-ink"
                transition={{ type: "spring", stiffness: 500, damping: 40 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

export function WorkIndex() {
  const [filter, setFilter] = useState<Filter>("All");
  const list = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  // Cursor-following label for fine pointers only
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });
  const [hovering, setHovering] = useState(false);
  const [fine, setFine] = useState(false);
  useEffect(() => setFine(window.matchMedia("(pointer: fine)").matches), []);

  return (
    <>
      <SiteHeader center={<FilterTabs value={filter} onChange={setFilter} id="header" />} />

      <section id="work" aria-labelledby="work-title" className="scroll-mt-20">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2 id="work-title" className="meta">
            Selected work, 2024–2025
          </h2>
          <div className="lg:hidden">
            <FilterTabs value={filter} onChange={setFilter} id="inline" />
          </div>
        </div>

        <motion.ul layout className="grid grid-cols-1 gap-y-14 md:gap-y-20">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p) => {
              return (
                <motion.li
                  key={p.slug}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                  className=""
                >
                  <Link
                    href={`/work/${p.slug}`}
                    className="group block"
                    onPointerEnter={() => setHovering(true)}
                    onPointerLeave={() => setHovering(false)}
                    onPointerMove={(e) => {
                      x.set(e.clientX);
                      y.set(e.clientY);
                    }}
                  >
                    <Reveal className="overflow-hidden rounded-[6px] bg-surface">
                      <div className="aspect-[16/10] transition-transform duration-[1200ms] ease-[var(--ease-out-quint)] group-hover:scale-[1.025]">
                        {p.coverVideo ? (
                          <video
                            src={p.coverVideo}
                            poster={p.coverImage}
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload="metadata"
                            aria-label={`${p.title} — ${p.summary}`}
                            className="size-full object-cover"
                          />
                        ) : p.coverImage ? (
                          <img
                            src={p.coverImage}
                            alt={`${p.title} — ${p.summary}`}
                            className="size-full object-cover"
                          />
                        ) : null}
                      </div>
                    </Reveal>
                    <div className="mt-3">
                      <h3 className="text-body font-medium">{p.title}</h3>
                      <p className="mt-0.5 text-small text-muted">
                        {p.category}, {p.years}
                      </p>
                    </div>
                  </Link>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </section>

      {fine && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-30 rounded-full bg-ink px-3 py-1.5 text-small text-paper"
          style={{ x: sx, y: sy, translateX: "14px", translateY: "14px" }}
          animate={{ opacity: hovering ? 1 : 0, scale: hovering ? 1 : 0.6 }}
          transition={{ duration: 0.2 }}
        >
          View case study
        </motion.div>
      )}
    </>
  );
}
