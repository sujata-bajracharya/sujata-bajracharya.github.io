import type { ReactNode } from "react";
import { about, experience, expertise, site } from "@/content/site";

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

function SocialIcon({ label }: { label: string }) {
  const common = { width: 15, height: 15, viewBox: "0 0 24 24", fill: "none", "aria-hidden": true } as const;

  if (label === "LinkedIn") {
    return (
      <svg {...common}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="3" fill="currentColor" opacity="0.16" />
        <rect x="3.5" y="3.5" width="17" height="17" rx="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 10v7M8 7.5v.01M12 17v-4.2A2.8 2.8 0 0 1 17.6 15v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (label === "Figma") {
    return (
      <svg {...common}>
        <path d="M8 3.5h4v5H8a2.5 2.5 0 1 1 0-5ZM12 3.5h4a2.5 2.5 0 1 1 0 5h-4v-5ZM8 8.5h4v5H8a2.5 2.5 0 1 1 0-5ZM12 8.5h4a2.5 2.5 0 1 1-4 2v-2ZM8 13.5h4v3.8A2.7 2.7 0 1 1 8 14.6v-1.1Z" fill="currentColor" opacity="0.16" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" fill="currentColor" opacity="0.16" />
      <path d="M8 16 16 8M9 8h7v7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Section({ id, index, title, children }: { id: string; index: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 border-t border-line pt-5">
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
            <span className="font-hand text-[0.98em]">Lalitpur, Nepal</span>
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
            <span className="font-hand text-[0.98em]">Yirifi.ai</span>
            <PhotoFrame
              src="/work/yirifi-site.png"
              alt="Yirifi website"
              className="left-0 w-[10.5rem]"
            />
          </span>
          {" "}and continue to explore product design, visual systems and front-end implementation.
        </p>
      </div>

      <div className="mt-16 grid gap-10 md:grid-cols-2">
        <div>
          <h3 className="meta mb-4">How I work</h3>
          <ul>
            {about.principles.map((p) => (
              <li key={p.title} className="py-4 transition-colors hover:text-ink">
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
    <Section id="experience" index="02" title="Experience">
      <ol>
        {experience.map((e, i) => (
          <li
            key={e.years}
            className="group grid grid-cols-2 gap-x-4 gap-y-2 py-5 md:grid-cols-[3rem_8rem_1fr_1fr_7rem]"
          >
            <span className="font-mono text-micro tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
            <span className="tabular-nums text-muted">{e.years}</span>
            <span className="text-right font-medium md:order-none md:text-left">{e.company}</span>
            <span className="text-muted md:text-ink">{e.role}</span>
            <span className="text-right text-small text-muted">{e.place}</span>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Expertise() {
  return (
    <Section id="expertise" index="03" title="Expertise">
      <div className="grid gap-x-16 gap-y-14 sm:grid-cols-2">
        {expertise.map((x, i) => (
          <div key={x.title} className="group">
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-micro tabular-nums text-muted">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-lead font-medium">{x.title}</h3>
            </div>
            <p className="mt-2 max-w-[38ch] text-muted">{x.body}</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-1.5">
              {x.items.map((i) => (
                <li key={i} className="text-small text-muted transition-colors group-hover:text-ink">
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
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24 border-t border-line pt-5">
      <div className="mb-12 flex items-center gap-3">
        <span className="font-mono text-micro tabular-nums text-muted">04</span>
        <h2 id="contact-title" className="font-serif text-title leading-[1] tracking-[-0.035em]">Contact</h2>
      </div>
      <p className="max-w-[36ch] font-serif text-[clamp(2rem,1.2rem+2.2vw,3.75rem)] leading-[1.05] tracking-[-0.035em] text-ink">
        Have a product or brand that needs to become one system? Tell me what you’re working on.
      </p>
      <a
        href={`mailto:${site.email}`}
        className="group mt-10 block w-fit font-serif text-[clamp(1.75rem,1rem+3vw,4.5rem)] leading-[1] tracking-[-0.035em] transition-[font-weight] duration-300 hover:font-medium"
      >
        <span>{site.email}</span>
      </a>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-small">
        {site.socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-small transition-colors hover:text-ink">
            <SocialIcon label={s.label} />
            {s.label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ))}
      </div>
    </section>
  );
}
