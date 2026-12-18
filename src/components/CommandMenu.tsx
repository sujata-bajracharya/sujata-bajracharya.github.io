"use client";

import { AnimatePresence, motion } from "framer-motion";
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

type Item = { id: string; group: string; label: string; hint?: string; run: () => void };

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

  const go = useCallback(
    (href: string) => {
      onClose();
      router.push(href);
    },
    [onClose, router],
  );

  const items: Item[] = useMemo(
    () => [
      { id: "index", group: "Go to", label: "Index", run: () => go("/") },
      { id: "about", group: "Go to", label: "About", run: () => go("/#about") },
      { id: "experience", group: "Go to", label: "Experience", run: () => go("/#experience") },
      { id: "expertise", group: "Go to", label: "Expertise", run: () => go("/#expertise") },
      ...projects.map((p) => ({
        id: p.slug,
        group: "Work",
        label: p.title,
        hint: `${p.category}, ${p.years}`,
        run: () => go(`/work/${p.slug}`),
      })),
      {
        id: "copy",
        group: "Contact",
        label: copied ? "Email copied" : `Copy ${site.email}`,
        run: () => {
          navigator.clipboard?.writeText(site.email).then(() => setCopied(true));
        },
      },
      { id: "mail", group: "Contact", label: "Write an email", run: () => (window.location.href = `mailto:${site.email}`) },
      ...site.socials.map((s) => ({
        id: s.label,
        group: "Contact",
        label: `Open ${s.label}`,
        run: () => window.open(s.href, "_blank", "noopener,noreferrer"),
      })),
    ],
    [go, copied],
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
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
      (returnFocus.current as HTMLElement | null)?.focus?.();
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
      transition={{ duration: 0.2 }}
    >
      <div className="absolute inset-0 bg-paper/60 backdrop-blur-md" onClick={onClose} aria-hidden />
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        onKeyDown={onKeyDown}
        className="relative w-full max-w-[34rem] overflow-hidden rounded-xl bg-white shadow-[0_30px_80px_-20px_rgba(28,29,26,0.35)] ring-1 ring-ink/10"
        initial={{ y: 12, scale: 0.98 }}
        animate={{ y: 0, scale: 1 }}
        exit={{ y: 8, scale: 0.98 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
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
            className="h-14 w-full bg-transparent text-body outline-none placeholder:text-muted focus-visible:outline-none"
          />
          <kbd className="meta rounded border border-line px-1.5 py-0.5 normal-case">Esc</kbd>
        </div>

        <ul id={listId} role="listbox" aria-label="Results" className="max-h-[52vh] overflow-y-auto p-2">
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
                {showGroup && <p className="meta px-3 pb-1 pt-3" aria-hidden>{item.group}</p>}
                <div
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={i === active}
                  onMouseMove={() => setActive(i)}
                  onClick={() => item.run()}
                  className={`flex cursor-pointer items-center justify-between rounded-md px-3 py-2.5 text-body transition-colors ${
                    i === active ? "bg-surface" : ""
                  }`}
                >
                  <span>{item.label}</span>
                  {item.hint && <span className="text-small text-muted">{item.hint}</span>}
                </div>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center justify-between border-t border-line px-4 py-2.5 text-small text-muted">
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

const Key = ({ children }: { children: ReactNode }) => (
  <kbd className="inline-flex h-5 min-w-5 items-center justify-center rounded border border-line bg-paper px-1 font-mono text-micro text-ink">
    {children}
  </kbd>
);
