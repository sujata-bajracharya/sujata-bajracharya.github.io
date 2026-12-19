"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import Link from "next/link";
import { ViewTransition, useEffect, useRef, useState, type CSSProperties } from "react";
import { projects, type Category } from "@/content/site";
import { Reveal } from "./Reveal";
import { SiteHeader } from "./SiteHeader";

type Filter = "All" | Category;
const FILTERS: Filter[] = ["All", "Brand", "Product"];

function FilterTabs({ value, onChange }: { value: Filter; onChange: (f: Filter) => void }) {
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
            className={`py-1 font-mono text-micro uppercase tracking-[0.02em] transition-colors ${
              active ? "font-semibold text-ink" : "font-normal text-muted hover:text-ink"
            }`}
          >
            {f}
            <sup className="ml-0.5 text-[0.6rem] tabular-nums">{count}</sup>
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
  const [showNav, setShowNav] = useState(true);
  // The list column is sized to its longest name so the gap to the images stays exact.
  const navListRef = useRef<HTMLOListElement>(null);
  const [navWidth, setNavWidth] = useState<number | null>(null);
  useEffect(() => {
    const el = navListRef.current;
    if (!el) return;
    const measure = () => setNavWidth(Math.ceil(el.getBoundingClientRect().width));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    if (localStorage.getItem("work-nav") === "hidden") setShowNav(false);
  }, []);
  const toggleNav = () =>
    setShowNav((v) => {
      localStorage.setItem("work-nav", v ? "hidden" : "shown");
      return !v;
    });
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
      <SiteHeader center={<FilterTabs value={filter} onChange={setFilter} />} />

      <section id="work" aria-labelledby="work-title" className="scroll-mt-20">
        <div className="sticky top-14 z-20 -mt-3 mb-3 flex flex-wrap items-center justify-between gap-4 bg-paper py-3">
          <h2 id="work-title" className="meta">Selected work, 2024–2025</h2>
          <div className="lg:hidden">
            <FilterTabs value={filter} onChange={setFilter} />
          </div>
          <button
            type="button"
            onClick={toggleNav}
            aria-expanded={showNav}
            aria-controls="work-project-nav"
            className="hidden items-center gap-2 font-mono text-micro uppercase tracking-[0.02em] text-muted transition-colors hover:text-ink xl:inline-flex"
          >
            {showNav ? "Hide projects list" : "Show projects list"}
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <rect x="1" y="1.5" width="12" height="11" rx="2" stroke="currentColor" strokeWidth="1.1" />
              <path d="M9 1.5v11" stroke="currentColor" strokeWidth="1.1" />
              {showNav && <rect x="9" y="1.5" width="4" height="11" fill="currentColor" opacity="0.35" />}
            </svg>
          </button>
        </div>

        <div
          style={{ "--nav-w": navWidth ? `${navWidth}px` : "11rem" } as CSSProperties}
          className={`xl:grid xl:transition-[grid-template-columns,column-gap] xl:duration-500 xl:ease-[var(--ease-out-quint)] ${
            showNav ? "xl:grid-cols-[minmax(0,1fr)_var(--nav-w)] xl:gap-x-12" : "xl:grid-cols-[minmax(0,1fr)_0px] xl:gap-x-0"
          }`}
        >
        <motion.ul layout className="grid min-w-0 grid-cols-1 gap-y-16 md:gap-y-8">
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
                  className="scroll-mt-8"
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
                    <ViewTransition name={`cover-${p.slug}`} share="morph" default="none">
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
                    </ViewTransition>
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

          <nav
            id="work-project-nav"
            aria-label="Jump to a project"
            inert={!showNav}
            className={`sticky top-32 hidden w-max self-start transition-opacity duration-300 xl:block ${
              showNav ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <ol ref={navListRef} className="w-max space-y-2">
              {list.map((project, index) => {
                const label = project.title.length > 12 ? `${project.title.slice(0, 12).trimEnd()}…` : project.title;
                const active = activeProject === project.slug;
                return (
                  <li key={project.slug}>
                    <a
                      href={`#project-${project.slug}`}
                      aria-current={active ? "location" : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        document.getElementById(`project-${project.slug}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
                        setActiveProject(project.slug);
                      }}
                      className={`flex items-baseline justify-end gap-3 text-right text-micro transition-colors ${
                        active ? "text-ink" : "text-muted hover:text-ink"
                      }`}
                    >
                      {/* Bold copy reserves width so the column doesn't shift as the active item changes */}
                      <span className="inline-grid justify-items-end" title={label !== project.title ? project.title : undefined}>
                        <span aria-hidden className={`col-start-1 row-start-1 ${active ? "font-medium" : ""}`}>
                          {label}
                        </span>
                        <span aria-hidden className="invisible col-start-1 row-start-1 font-medium">
                          {label}
                        </span>
                        <span className="sr-only">{project.title}</span>
                      </span>
                      <span className="font-mono text-micro tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>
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
