"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useProjectForm } from "./ProjectForm";
import { useRouter } from "next/navigation";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { projects, site } from "@/content/site";
import { lockScroll } from "@/lib/scrollLock";

type Item = {
  id: string;
  group: string;
  label: string;
  hint?: string;
  thumbnail?: string;
  icon?: "home" | "about" | "experience" | "expertise" | "work" | "copy" | "mail" | "link";
  run: () => void;
};

const Ctx = createContext<{ open: () => void }>({ open: () => {} });
export const useCommandMenu = () => useContext(Ctx);

export function CommandMenuProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const open = useCallback(() => setOpen(true), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <Ctx.Provider value={{ open }}>
      {children}
      <AnimatePresence>{isOpen && <Palette onClose={() => setOpen(false)} />}</AnimatePresence>
    </Ctx.Provider>
  );
}

function Palette({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<Element | null>(null);
  const listId = useId();
  const { open: openProjectForm } = useProjectForm();

  const go = useCallback(
    (href: string) => {
      onClose();
      router.push(href);
    },
    [onClose, router],
  );

  const items: Item[] = useMemo(
    () => [
      { id: "index", group: "Go to", label: "Work", icon: "home", run: () => go("/") },
      { id: "about", group: "Go to", label: "About", icon: "about", run: () => go("/about") },
      { id: "experience", group: "Go to", label: "Experience", icon: "experience", run: () => go("/about#experience") },
      { id: "education", group: "Go to", label: "Education", icon: "experience", run: () => go("/about#education") },
      { id: "expertise", group: "Go to", label: "Expertise", icon: "expertise", run: () => go("/about#expertise") },
      { id: "contact", group: "Go to", label: "Contact", icon: "mail", run: () => go("/about#contact") },
      ...projects.map((p) => ({
        id: p.slug,
        group: "Work",
        label: p.title,
        hint: `${p.category}, ${p.years}`,
        thumbnail: p.coverImage,
        icon: "work" as const,
        run: () => go(`/work/${p.slug}`),
      })),
      {
        id: "start",
        group: "Contact",
        label: "Start a project",
        icon: "mail",
        run: () => {
          onClose();
          openProjectForm();
        },
      },
      {
        id: "copy",
        group: "Contact",
        label: copied ? "Email copied" : `Copy ${site.email}`,
        icon: "copy",
        run: () => {
          navigator.clipboard?.writeText(site.email).then(() => setCopied(true));
        },
      },
      { id: "mail", group: "Contact", label: "Write an email", icon: "mail", run: () => (window.location.href = `mailto:${site.email}`) },
      ...site.socials.filter((s) => !s.href.startsWith("mailto:")).map((s) => ({
        id: s.label,
        group: "Contact",
        label: `Open ${s.label}`,
        icon: "link" as const,
        run: () => window.open(s.href, "_blank", "noopener,noreferrer"),
      })),
    ],
    [go, copied, onClose, openProjectForm],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) => `${i.label} ${i.hint ?? ""} ${i.group}`.toLowerCase().includes(q));
  }, [items, query]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    returnFocus.current = document.activeElement;
    inputRef.current?.focus();
    const unlock = lockScroll();
    const dialog = dialogRef.current;
    return () => {
      unlock();
      // Only hand focus back if another dialog hasn't taken it in the meantime
      const current = document.activeElement;
      if (!current || current === document.body || dialog?.contains(current)) {
        (returnFocus.current as HTMLElement | null)?.focus?.();
      }
    };
  }, []);

  useEffect(() => {
    document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, listId]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      filtered[active]?.run();
    } else if (e.key === "Tab") {
      // keep focus inside the dialog
      const focusables = dialogRef.current?.querySelectorAll<HTMLElement>("input, button");
      if (!focusables?.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  let lastGroup = "";

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[14vh]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.24 }}
    >
      <motion.div
        className="absolute inset-0 bg-black/70"
        onClick={onClose}
        aria-hidden
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        onKeyDown={onKeyDown}
        className="relative w-full max-w-[31rem] overflow-hidden rounded-lg bg-paper text-ink shadow-[0_24px_60px_-20px_rgba(0,0,0,0.38)] ring-1 ring-ink/10"
        initial={{ y: 12, scale: 0.98 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 8, scale: 0.98 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center gap-2.5 border-b border-line px-3.5">
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={filtered[active] ? `${listId}-${active}` : undefined}
            aria-autocomplete="list"
            placeholder="Search pages, projects and links"
            className="h-12 w-full bg-transparent text-small outline-none placeholder:text-muted focus-visible:outline-none"
          />
          <kbd className="meta shrink-0 rounded-md border border-line bg-surface px-2 py-1 normal-case">Esc</kbd>
        </div>

        <ul id={listId} role="listbox" aria-label="Results" className="max-h-[46vh] overflow-y-auto p-1.5">
          {filtered.length === 0 && (
            <li className="px-3 py-8 text-center text-small text-muted">
              Nothing matches “{query}”. Try a project name or “email”.
            </li>
          )}
          {filtered.map((item, i) => {
            const showGroup = item.group !== lastGroup;
            lastGroup = item.group;
            return (
              <li key={item.id} role="presentation">
                {showGroup && (
                  <p className="meta px-2.5 pb-1 pt-2" aria-hidden>{item.group}</p>
                )}
                <motion.div
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={i === active}
                  onMouseMove={() => setActive(i)}
                  onClick={() => item.run()}
                  layout
                  className={`group/result flex cursor-pointer items-center gap-2.5 rounded-md px-2 py-1.5 text-small transition-colors ${
                    i === active ? "bg-surface" : ""
                  }`}
                >
                  <div className="flex size-4 shrink-0 items-center justify-center text-muted transition-colors duration-200 group-hover/result:text-ink">
                    <ItemIcon kind={item.icon} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="block truncate">{item.label}</span>
                  </div>
                  {item.hint && <span className="text-small text-muted">{item.hint}</span>}
                </motion.div>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-between border-t border-line px-3.5 py-2 text-micro text-muted">
          <span className="flex items-center gap-1.5">
            <Key>↑</Key>
            <Key>↓</Key> Move
          </span>
          <span className="flex items-center gap-1.5">
            Open <Key>↵</Key>
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
    <circle cx="11" cy="11" r="6.25" fill="currentColor" opacity="0.16" />
    <circle cx="11" cy="11" r="6.25" stroke="currentColor" strokeWidth="1.5" />
    <path d="m15.5 15.5 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

const ItemIcon = ({ kind }: { kind?: Item["icon"] }) => {
  const common = { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", "aria-hidden": true } as const;

  if (kind === "home") {
    return (
      <svg {...common}>
        <path d="M4 11.2 12 4l8 7.2v7.3a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5v-7.3Z" fill="currentColor" opacity="0.18" />
        <path d="m4 11.2 8-7.2 8 7.2M7.5 20v-6.5h9V20" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === "about") {
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="8" fill="currentColor" opacity="0.16" />
        <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 10.5v6M12 7.5h.01" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "experience") {
    return (
      <svg {...common}>
        <rect x="3.5" y="7" width="17" height="12" rx="2" fill="currentColor" opacity="0.16" />
        <rect x="3.5" y="7" width="17" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3.5 12h17" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }
  if (kind === "expertise") {
    return (
      <svg {...common}>
        <path d="M5 18V9l7-4 7 4v9" fill="currentColor" opacity="0.16" />
        <path d="M5 18V9l7-4 7 4v9M8 18v-6h8v6M12 5v13" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === "copy") {
    return (
      <svg {...common}>
        <rect x="8" y="8" width="11" height="11" rx="2" fill="currentColor" opacity="0.16" />
        <rect x="5" y="5" width="11" height="11" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="M11 11h6v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (kind === "mail") {
    return (
      <svg {...common}>
        <rect x="3.5" y="5.5" width="17" height="13" rx="2" fill="currentColor" opacity="0.16" />
        <rect x="3.5" y="5.5" width="17" height="13" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <path d="m5 8 7 5 7-5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === "link") {
    return (
      <svg {...common}>
        <path d="M9.5 14.5 14.5 9.5M7.5 16.5l-1 1a3.54 3.54 0 0 1-5-5l4-4a3.54 3.54 0 0 1 5 0M16.5 7.5l1-1a3.54 3.54 0 0 1 5 5l-4 4a3.54 3.54 0 0 1-5 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" fill="currentColor" opacity="0.16" />
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 15.5 12 8l4 7.5M9.5 13h5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

const Key = ({ children }: { children: ReactNode }) => (
  <kbd className="inline-flex h-5 min-w-5 items-center justify-center rounded border border-line bg-paper px-1 font-mono text-micro text-ink">
    {children}
  </kbd>
);
