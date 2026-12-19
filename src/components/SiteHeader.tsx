"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, ViewTransition, type ReactNode } from "react";
import { site } from "@/content/site";
import { useCommandMenu } from "./CommandMenu";
import { useProjectForm } from "./ProjectForm";

export function SiteHeader({ center }: { center?: ReactNode }) {
  const { open } = useCommandMenu();
  const { open: openProjectForm } = useProjectForm();
  const pathname = usePathname() ?? "/";
  const onAbout = pathname.startsWith("/about");
  const [mac, setMac] = useState(true);
  const [dark, setDark] = useState(false);
  const themeButtonRef = useRef<HTMLButtonElement>(null);
  const activeViewTransition = useRef<{ skipTransition: () => void } | null>(null);
  useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform));
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const next = !document.documentElement.classList.contains("dark");
    const rect = themeButtonRef.current?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 84;
    const y = rect ? rect.top + rect.height / 2 : 28;

    document.documentElement.style.setProperty("--theme-x", `${x}px`);
    document.documentElement.style.setProperty("--theme-y", `${y}px`);

    const applyTheme = () => {
      document.documentElement.classList.toggle("dark", next);
      document.documentElement.style.colorScheme = next ? "dark" : "light";
      localStorage.setItem("theme", next ? "dark" : "light");
      setDark(next);
    };

    const transitionDocument = document as Document & {
      startViewTransition?: (callback: () => void) => { ready: Promise<void>; finished: Promise<void>; skipTransition: () => void };
    };

    if (
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      transitionDocument.startViewTransition
    ) {
      activeViewTransition.current?.skipTransition();
      const root = document.documentElement;
      root.classList.add("theme-vt");
      const transition = transitionDocument.startViewTransition(applyTheme);
      activeViewTransition.current = transition;
      transition.finished.finally(() => {
        if (activeViewTransition.current === transition) root.classList.remove("theme-vt");
      });
    } else {
      applyTheme();
    }
  };

  return (
    <ViewTransition name="site-header" share="site-header" default="none">
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/70 bg-paper">
      <div className="grid h-14 grid-cols-[1fr_auto] items-center px-[var(--gutter)] lg:grid-cols-[var(--rail)_1fr_auto]">
        <Link href="/" className="group flex w-fit items-center gap-2" aria-label={`${site.name}, home`}>
          <span className="size-3 bg-ink transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:rotate-45" aria-hidden />
          <span className="font-mono text-small tracking-[0.02em] uppercase">{site.name}</span>
          <span className="ml-1 hidden items-center gap-1.5 text-micro text-muted xl:flex">
            <span className="relative size-1.5" aria-hidden>
              <span className="absolute inset-0 animate-ping rounded-full bg-signal opacity-40 motion-reduce:hidden" />
              <span className="relative block size-1.5 rounded-full bg-signal" />
            </span>
            Available
          </span>
        </Link>
        <div className="hidden min-w-0 lg:block">{center}</div>
        <div className="flex items-center gap-2">
          <nav aria-label="Primary" className="mr-2 flex items-center gap-4 font-mono text-micro uppercase tracking-[0.02em]">
            <Link
              href="/"
              aria-current={!onAbout ? "page" : undefined}
              className={!onAbout ? "font-semibold text-ink" : "text-muted transition-colors hover:text-ink"}
            >
              Work
            </Link>
            <Link
              href="/about"
              aria-current={onAbout ? "page" : undefined}
              className={onAbout ? "font-semibold text-ink" : "text-muted transition-colors hover:text-ink"}
            >
              About
            </Link>
          </nav>
          <button
            ref={themeButtonRef}
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            title={dark ? "Light mode" : "Dark mode"}
            className="flex size-8 items-center justify-center rounded-full border border-line text-body text-ink transition-colors hover:bg-surface"
          >
            {dark ? "☀" : "◐"}
          </button>
          <button
            type="button"
            onClick={open}
            aria-haspopup="dialog"
            aria-keyshortcuts="Meta+K Control+K"
            aria-label="Open menu"
            title="Open menu"
            className="group flex size-8 items-center justify-center rounded-full border border-line text-ink transition-[background-color,transform] duration-300 hover:bg-surface active:scale-95"
          >
            <span className="flex flex-col gap-[3px]" aria-hidden>
              <span className="block h-px w-3.5 bg-current transition-transform duration-300 group-hover:translate-x-px" />
              <span className="block h-px w-3.5 bg-current transition-transform duration-300 group-hover:-translate-x-px" />
            </span>
          </button>
          <button
            type="button"
            onClick={openProjectForm}
            aria-haspopup="dialog"
            className="hidden h-8 items-center rounded-full bg-ink px-3.5 text-small text-paper transition-[transform,background-color,color] duration-300 hover:-translate-y-px hover:bg-surface hover:text-ink active:translate-y-0 sm:flex"
          >
            Start a project
          </button>
        </div>
      </div>
    </header>
    </ViewTransition>
  );
}
