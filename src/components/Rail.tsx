import { ViewTransition, type ReactNode } from "react";
import { site } from "@/content/site";
import { LocalTime } from "./LocalTime";

/**
 * The left rail: sticky on large screens, flows inline on small ones.
 * `top` holds page-specific content (bio on the index, metadata on case studies).
 */
export function Rail({ top, label }: { top: ReactNode; label: string }) {
  return (
    <ViewTransition name="site-rail" share="rail-swap" default="none">
    <aside
      aria-label={label}
      className="relative px-[var(--gutter)] pb-10 pt-20 lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-[var(--rail)] lg:h-dvh lg:flex-col lg:justify-between lg:pb-6"
    >
      <div className="max-w-[26rem] lg:max-w-none">{top}</div>

      <div className="mt-12 lg:mt-0">
        <dl className="border-t border-line text-small">
          <MetaRow term="Local time">
            <LocalTime timeZone={site.timeZone} />
          </MetaRow>
          <MetaRow term="Based in">{site.location.split(",")[0]}</MetaRow>
          <MetaRow term="Status">
            <span className="flex items-center gap-2">
              <span className="relative flex size-1.5" aria-hidden>
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-signal opacity-50 motion-reduce:hidden" />
                <span className="relative inline-flex size-1.5 rounded-full bg-signal" />
              </span>
              Available
            </span>
          </MetaRow>
        </dl>
        <p className="mt-5 text-micro text-muted">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </aside>
    </ViewTransition>
  );
}

function MetaRow({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-line py-2.5">
      <dt className="meta">{term}</dt>
      <dd>{children}</dd>
    </div>
  );
}
