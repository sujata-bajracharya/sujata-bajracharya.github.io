import { Rail } from "@/components/Rail";
import { About, Contact, Experience, Expertise, Hero } from "@/components/Sections";
import { WorkIndex } from "@/components/WorkIndex";
import { site } from "@/content/site";

export default function Home() {
  return (
    <div className="lg:grid lg:grid-cols-[var(--rail)_1fr]">
      <Rail label="Introduction" top={<Intro />} />
      <main id="main" className="relative px-[var(--gutter)] pb-24 lg:pt-20">
        <span className="frame-rule absolute inset-y-0 left-0 hidden w-px lg:block" aria-hidden />
        <Hero />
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
        {site.intro.bio}{" "}
        <a href={site.intro.company.url} className="rounded-[3px] bg-surface px-1 py-0.5 transition-colors hover:bg-line">
          {site.intro.company.name}
        </a>{" "}
        {site.intro.bioEnd}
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
