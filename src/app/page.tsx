import { Rail } from "@/components/Rail";
import { About, Contact, Experience, Expertise } from "@/components/Sections";
 import { WorkIndex } from "@/components/WorkIndex";
import { site } from "@/content/site";

export default function Home() {
  return (
    <div className="w-full min-w-0 overflow-x-hidden lg:grid lg:grid-cols-[var(--rail)_1fr]">
       <Rail label="Introduction" top={<Intro />} />
       <main id="main" className="relative min-w-0 px-[var(--gutter)] pb-24 lg:col-start-2 lg:pt-20">
         <span className="frame-rule absolute inset-y-0 left-0 hidden w-px lg:block" aria-hidden />
         <WorkIndex />
        <div className="mt-32 space-y-28 md:mt-40 md:space-y-36">
          <About />
          <Experience />
          <Expertise />
          <Contact />
        </div>
      </main>
    </div>
  );
}

function Intro() {
  return (
    <div className="text-body">
      <p>
        UI/UX and front-end designer based in{" "}
        <span className="group relative inline-block">
          <span className="cursor-default underline decoration-line decoration-1 underline-offset-4">
            Lalitpur, Nepal
          </span>
          <span
            role="tooltip"
            className="pointer-events-none absolute bottom-full left-0 z-50 mb-2 w-[8.5rem] rotate-[-2deg] translate-y-1 rounded-[5px] border-[5px] border-paper bg-paper p-0 opacity-0 shadow-[0_12px_30px_rgba(28,29,26,0.18)] transition-all duration-300 ease-[var(--ease-out-quint)] group-hover:translate-y-0 group-hover:rotate-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:rotate-0 group-focus-within:opacity-100"
          >
            <img
              src="/lalitpur-nepal.jpg"
              alt="Lalitpur, Nepal"
              className="aspect-[4/5] w-full rounded-[2px] object-cover"
            />
          </span>
        </span>
        . Currently working at{" "}
        <span className="group relative inline-block">
          <a
            href={site.intro.company.url}
            className="rounded-[3px] underline decoration-line decoration-1 underline-offset-4 transition-colors hover:bg-surface"
          >
            {site.intro.company.name}
          </a>
          <span
            role="tooltip"
            className="pointer-events-none absolute bottom-full left-0 z-50 mb-2 w-[10.5rem] rotate-[-1deg] translate-y-1 rounded-[5px] border-[5px] border-paper bg-paper p-0 opacity-0 shadow-[0_12px_30px_rgba(28,29,26,0.18)] transition-all duration-300 ease-[var(--ease-out-quint)] group-hover:translate-y-0 group-hover:rotate-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:rotate-0 group-focus-within:opacity-100"
          >
            <img
              src="/work/yirifi-site.png"
              alt="Yirifi website"
              className="aspect-[16/10] w-full rounded-[2px] object-cover"
            />
          </span>
        </span>{" "}
        and building practical, user-centred products.
      </p>
      <p className="mt-4">
        Read more{" "}
        <a href="#about" className="ulink">
          about me
        </a>
        , see my{" "}
        <a href="#experience" className="ulink">
          experience
        </a>
        , or{" "}
        <a href="#contact" className="ulink">
          get in touch
        </a>
        .
      </p>
      <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-small text-muted">
        {site.socials.map((s) => (
          <li key={s.label}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-ink">
              {s.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
