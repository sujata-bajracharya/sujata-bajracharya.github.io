import type { ReactNode } from "react";
import { about, education, experience, expertise, site } from "@/content/site";

function PhotoFrame({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <span
      role="tooltip"
      className={`pointer-events-none absolute bottom-full z-50 mb-2 rotate-[-2deg] translate-y-1 rounded-[5px] border-[5px] border-paper bg-paper p-0 opacity-0 shadow-[0_12px_30px_rgba(28,29,26,0.18)] transition-all duration-300 ease-[var(--ease-out-quint)] group-hover:translate-y-0 group-hover:rotate-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:rotate-0 group-focus-within:opacity-100 ${className}`}
    >
      <img src={src} alt={alt} className="aspect-[4/3] w-full rounded-[2px] object-cover" />
    </span>
  );
}

const isMail = (href: string) => href.startsWith("mailto:");

function SocialIcon() {
  const box = "inline-flex size-4 shrink-0 items-center justify-center transition-transform duration-300 ease-[var(--ease-out-quint)] group-hover:-translate-y-px";

  // LinkedIn
  return (
    <span className={box} aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 24 24">
        <rect width="24" height="24" rx="4" fill="#0A66C2" />
        <path
          fill="#fff"
          d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13Zm1.78 13.02H3.56V9h3.56v11.45Z"
        />
      </svg>
    </span>
  );
}

function Section({ id, index, title, children }: { id: string; index: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24">
      <div className="grid gap-y-8 md:grid-cols-[12rem_1fr] md:gap-x-16">
        <div className="flex items-start gap-3">
          <span className="mt-1 font-mono text-micro tabular-nums text-muted">{index}</span>
          <h2 id={`${id}-title`} className="font-serif text-title leading-[1] tracking-[-0.035em]">
            {title}
          </h2>
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <Section id="about" index="01" title="About">
      <div className="max-w-[44rem] space-y-5 font-serif text-[clamp(1.5rem,1rem+1.25vw,2.25rem)] leading-[1.18] tracking-[-0.025em] text-ink">
        <p>
          I’m Sujata Bajracharya, a UI/UX and front-end designer based in{" "}
          <span className="group relative inline-block text-muted">
            <span className="accent-gradient font-hand text-[1.15em]">Lalitpur, Nepal</span>
            <PhotoFrame
              src="/lalitpur-nepal.jpg"
              alt="Lalitpur, Nepal"
              className="left-0 w-[8.5rem]"
            />
          </span>
          .
        </p>
        <p>I design digital experiences at the intersection of aesthetics and functionality, turning complex ideas into interfaces that feel clear, useful and human.</p>
        <p>
          I’m currently working with{" "}
          <span className="group relative inline-block text-muted">
            <span className="accent-gradient font-hand text-[1.15em]">Yirifi.ai</span>
            <PhotoFrame
              src="/work/yirifi-site.png"
              alt="Yirifi website"
              className="left-0 w-[10.5rem]"
            />
          </span>
          {" "}and continue to explore product design, visual systems and front-end implementation.
        </p>
      </div>

      <div className="mt-12 grid gap-10 md:grid-cols-2">
        <div>
          <h3 className="meta mb-4">How I work</h3>
          <ul>
            {about.principles.map((p) => (
              <li key={p.title} className="py-2.5 transition-colors hover:text-ink">
                <p className="font-medium">{p.title}</p>
                <p className="text-muted">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="meta mb-4">Recognition</h3>
          <ul>
            {about.recognition.map((r) => (
              <li key={r.title} className="grid grid-cols-[4rem_1fr] py-2.5">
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
    <Section id="experience" index="02" title="Experience">
      <ol className="-mx-3">
        {experience.map((e) => (
          <li key={e.company}>
            <details className="disclosure group/row rounded-xl transition-colors hover:bg-surface/50 open:bg-surface/60">
              <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 px-3 py-3 sm:grid-cols-[10rem_1fr_auto] [&::-webkit-details-marker]:hidden">
                <span className="col-span-2 text-small tabular-nums text-muted sm:col-span-1">{e.years}</span>
                <span className="min-w-0">
                  <span className="block font-serif text-[1.5rem] leading-[1.1] tracking-[-0.02em]">{e.company}</span>
                  <span className="mt-0.5 block text-small text-muted">{e.role}</span>
                </span>
                <span
                  aria-hidden
                  className="relative flex size-6 items-center justify-center self-center text-muted transition-colors group-hover/row:text-ink"
                >
                  <span className="absolute h-px w-2.5 bg-current" />
                  <span className="absolute h-2.5 w-px bg-current transition-transform duration-300 ease-[var(--ease-out-quint)] group-open/row:scale-y-0" />
                </span>
              </summary>
              <div className="px-3 pb-5 sm:pl-[calc(10rem+2.25rem)]">
                <p className="text-small text-muted">
                  {e.type}
                  {e.place && ` · ${e.place}`}
                </p>
                {e.summary && <p className="mt-2 max-w-[56ch] leading-relaxed">{e.summary}</p>}
              </div>
            </details>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" index="03" title="Education">
      <ul>
        {education.map((e) => (
          <li key={e.school} className="grid grid-cols-1 items-baseline gap-x-6 gap-y-1 py-3 sm:grid-cols-[10rem_1fr]">
            <span className="text-small tabular-nums text-muted">{e.years}</span>
            <span>
              <span className="block font-serif text-[1.5rem] leading-[1.1] tracking-[-0.02em]">{e.school}</span>
              <span className="mt-0.5 block text-small text-muted">
                {e.degree} · {e.place}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Expertise() {
  return (
    <Section id="expertise" index="04" title="Expertise">
      <div className="space-y-10">
        {expertise.map((x, i) => (
          <div key={x.title} className="grid gap-x-10 gap-y-3 md:grid-cols-[15rem_1fr]">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-micro tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-lead font-medium">{x.title}</h3>
            </div>
            <div>
              <p className="max-w-[48ch] text-muted">{x.body}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {x.items.map((item) => (
                  <li key={item} className="rounded-full bg-surface/70 px-3 py-1 text-small text-ink/80">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Contact({ index }: { index?: string }) {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24">
      <div className="mb-8 flex items-center gap-3">
        {index && <span className="font-mono text-micro tabular-nums text-muted">{index}</span>}
        <h2 id="contact-title" className="font-serif text-title leading-[1] tracking-[-0.035em]">Contact</h2>
      </div>
      <p className="max-w-[36ch] font-serif text-[clamp(2rem,1.2rem+2.2vw,3.75rem)] leading-[1.05] tracking-[-0.035em] text-ink">
        Have a product or brand that needs to become one system? Tell me what you’re working on.
      </p>
      <a
        href={`mailto:${site.email}`}
        className="fill-link mt-10 inline-block max-w-full break-all px-[0.15em] pb-[0.08em] pt-[0.04em] font-serif text-[clamp(1.5rem,0.9rem+2.2vw,3.25rem)] leading-[1.1] tracking-[-0.03em]"
      >
        {site.email}
      </a>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-small">
        {/* The email is already shown above, so only external profiles are listed here */}
        {site.socials
          .filter((s) => !isMail(s.href))
          .map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 text-small transition-colors hover:text-ink"
            >
              <SocialIcon />
              {s.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
      </div>
    </section>
  );
}
