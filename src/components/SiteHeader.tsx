"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { site } from "@/content/site";
import { useCommandMenu } from "./CommandMenu";

export function SiteHeader({ center }: { center?: ReactNode }) {
  const { open } = useCommandMenu();
  const [mac, setMac] = useState(true);
  useEffect(() => setMac(/Mac|iPhone|iPad/.test(navigator.platform)), []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-paper/85 backdrop-blur-md supports-[backdrop-filter]:bg-paper/70">
      <div className="grid h-14 grid-cols-[1fr_auto] items-center px-[var(--gutter)] lg:grid-cols-[var(--rail)_1fr_auto]">
        <Link href="/" className="group flex w-fit items-center gap-2.5" aria-label={`${site.name}, home`}>
          <span className="size-3 bg-ink transition-transform duration-500 ease-[var(--ease-out-quint)] group-hover:rotate-45" aria-hidden />
          <span className="font-mono text-small tracking-[0.02em] uppercase">{site.name}</span>
        </Link>
        <div className="hidden min-w-0 lg:block">{center}</div>
        <button
          type="button"
          onClick={open}
          aria-haspopup="dialog"
          aria-keyshortcuts="Meta+K Control+K"
          className="flex items-center gap-2 rounded-md bg-ink py-1.5 pl-3 pr-1.5 text-small text-paper transition-opacity hover:opacity-85"
        >
          Menu
          <kbd className="rounded bg-paper/15 px-1.5 font-mono text-micro">{mac ? "⌘K" : "Ctrl K"}</kbd>
        </button>
      </div>
    </header>
  );
}
