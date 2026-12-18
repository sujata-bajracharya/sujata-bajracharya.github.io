import type { ReactNode } from "react";
import { about, experience, expertise, site } from "@/content/site";
import { CopyEmail } from "./CopyEmail";
import { HeroHeadline } from "./HeroHeadline";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pb-20 pt-4 md:pb-28 lg:pt-2">
      <HeroHeadline id="hero-title" text={site.intro.headline} />
      <div className="mt-10 grid gap-6 border-t border-line pt-5 text-small md:grid-cols-3">
        <p className="text-muted">
          <span className="block text-ink">{site.role}</span>
          UI/UX, product and front-end
        </p>
        <p className="text-muted">
          <span className="block text-ink">Now</span>
          Principal Designer at {site.intro.company.name}
        </p>
        <p className="text-muted">
          <span className="block text-ink">Next</span>
          {site.availability}
        </p>
      </div>
    </section>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 border-t border-line pt-6">
      <div className="grid gap-y-8 md:grid-cols-[minmax(10rem,1fr)_3fr] md:gap-x-[var(--gutter)]">
        <h2 id={`${id}-title`} className="font-serif text-title tracking-[-0.02em]">
          {title}
        </h2>
        <div>{children}</div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <Section id="about" title="About">
      <div className="max-w-[40rem] space-y-5 text-lead text-ink">
        {about.paragraphs.map((p) => (
          <p key={p.slice(0, 20)}>{p}</p>
        ))}
      </div>

      <div className="mt-14 grid gap-10 md:grid-cols-2">
        <div>
          <h3 className="meta mb-4">How I work</h3>
          <ul className="divide-y divide-line border-y border-line">
            {about.principles.map((p) => (
              <li key={p.title} className="py-4">
                <p className="font-medium">{p.title}</p>
                <p className="text-muted">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="meta mb-4">Recognition</h3>
          <ul className="divide-y divide-line border-y border-line">
            {about.recognition.map((r) => (
              <li key={r.title} className="grid grid-cols-[4rem_1fr] py-4">
                <span className="tabular-nums text-muted">{r.year}</span>
                <span>{r.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="border-t border-ink">
        {experience.map((e) => (
          <li
            key={e.years}
            className="group grid grid-cols-2 gap-x-4 gap-y-1 border-b border-line py-4 transition-colors hover:bg-surface/60 md:grid-cols-[10rem_1fr_1fr_8rem] md:px-2"
          >
            <span className="tabular-nums text-muted">{e.years}</span>
            <span className="text-right font-medium md:order-none md:text-left">{e.company}</span>
            <span className="text-muted md:text-ink">{e.role}</span>
            <span className="text-right text-muted">{e.place}</span>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Expertise() {
  return (
    <Section id="expertise" title="Expertise">
      <div className="grid gap-x-[var(--gutter)] gap-y-12 sm:grid-cols-2">
        {expertise.map((x) => (
          <div key={x.title} className="border-t border-ink pt-4">
            <h3 className="text-lead font-medium">{x.title}</h3>
            <p className="mt-2 max-w-[38ch] text-muted">{x.body}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {x.items.map((i) => (
                <li key={i} className="rounded-full border border-line px-3 py-1 text-small">
                  {i}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 border-t border-ink pt-6">
      <h2 id="contact-title" className="meta">
        Contact
      </h2>
      <p className="mt-6 max-w-[30ch] text-lead text-muted">
        Have a product or brand that needs to become one system? Tell me what you’re working on.
      </p>
      <a
        href={`mailto:${site.email}`}
        className="group mt-6 block w-fit font-serif text-[clamp(2.25rem,1rem+5vw,6rem)] leading-[1] tracking-[-0.035em]"
      >
        <span className="ulink">{site.email}</span>
      </a>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-small">
        <CopyEmail email={site.email} />
        {site.socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="ulink">
            {s.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ))}
      </div>
    </section>
  );
}
