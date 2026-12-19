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
            className={`relative py-1 font-mono text-micro uppercase tracking-[0.02em] transition-colors ${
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
  const [activeProject, setActiveProject] = useState(list[0]?.slug ?? "");

  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });
  const [hovering, setHovering] = useState(false);
  const [fine, setFine] = useState(false);
  useEffect(() => setFine(window.matchMedia("(pointer: fine)").matches), []);
  useEffect(() => {
    setActiveProject(list[0]?.slug ?? "");

    const items = list
      .map((project) => document.getElementById(`project-${project.slug}`))
      .filter((item): item is HTMLElement => item !== null);

    if (!items.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) {
          setActiveProject(visible.target.id.replace("project-", ""));
        }
      },
      { rootMargin: "-24% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [filter]);

  return (
    <>
      <SiteHeader center={<FilterTabs value={filter} onChange={setFilter} id="header" />} />

      <section id="work" aria-labelledby="work-title" className="scroll-mt-20">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2 id="work-title" className="meta">Selected work, 2024–2025</h2>
          <div className="lg:hidden">
            <FilterTabs value={filter} onChange={setFilter} id="inline" />
          </div>
        </div>

        <motion.ul layout className="grid grid-cols-1 gap-y-16 md:gap-y-20">
          <AnimatePresence mode="popLayout" initial={false}>
            {list.map((p, i) => {
              return (
                <motion.li
                  key={p.slug}
                  id={`project-${p.slug}`}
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
                    <div className="mt-3 flex items-baseline justify-between gap-6">
                      <div>
                        <h3 className="text-body font-medium">{p.title}</h3>
                        <p className="text-body text-muted">{p.category}, {p.years}</p>
                      </div>
                      <p className="hidden max-w-[34ch] text-right text-small text-muted opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 md:block">
                        {p.summary}
                      </p>
                    </div>
                  </Link>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </section>

      <nav
        aria-label="Project timeline"
        className="fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end 2xl:flex"
      >
        <div className="relative flex flex-col items-end gap-3 before:absolute before:bottom-3 before:right-[5px] before:top-3 before:w-px before:bg-line">
          {list.map((project, index) => {
            const active = activeProject === project.slug;
            return (
              <button
                key={project.slug}
                type="button"
                aria-label={`Go to ${project.title}`}
                aria-current={active ? "location" : undefined}
                onClick={() =>
                  document.getElementById(`project-${project.slug}`)?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  })
                }
                className="group relative flex h-4 items-center"
              >
                <span
                  className={`absolute right-3 translate-x-1 whitespace-nowrap rounded-full border border-line bg-paper px-2 py-1 font-mono text-micro text-muted opacity-0 shadow-[0_6px_18px_rgba(28,29,26,0.08)] transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 ${
                    active ? "group-hover:opacity-100" : ""
                  }`}
                >
                  {String(index + 1).padStart(2, "0")} · {project.title}
                </span>
                <span
                  className={`relative z-10 size-[11px] rounded-full border transition-all duration-300 ${
                    active
                      ? "scale-125 border-ink bg-ink"
                      : "border-muted bg-paper group-hover:scale-110 group-hover:border-ink"
                  }`}
                  aria-hidden
                />
              </button>
            );
          })}
        </div>
      </nav>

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
