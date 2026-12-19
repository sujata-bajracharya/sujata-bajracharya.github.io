import type { Metadata } from "next";
import { PageContent } from "@/components/PageContent";
import { Rail } from "@/components/Rail";
import { About, Contact, Education, Experience, Expertise } from "@/components/Sections";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}: experience, education, expertise and how to get in touch.`,
  alternates: { canonical: "/about" },
};

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "expertise", label: "Expertise" },
  { id: "contact", label: "Contact" },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <div className="w-full min-w-0 overflow-x-hidden lg:grid lg:grid-cols-[var(--rail)_1fr]">
        <Rail
          label="On this page"
          top={
            <nav aria-label="On this page">
              <p className="meta mb-4">On this page</p>
              <ol className="space-y-2 text-body">
                {SECTIONS.map((s, i) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="group flex items-baseline gap-3 text-muted transition-colors hover:text-ink">
                      <span className="font-mono text-micro tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                      {s.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          }
        />
        <main id="main" className="relative min-w-0 px-[var(--gutter)] pb-24 lg:col-start-2 lg:pt-20">
          <span className="frame-rule absolute inset-y-0 left-0 hidden w-px lg:block" aria-hidden />
          <PageContent>
          <div className="space-y-20 md:space-y-24 [&>section]:border-t [&>section]:border-line [&>section]:pt-5">
            <About />
            <Experience />
            <Education />
            <Expertise />
            <Contact index="05" />
          </div>
          </PageContent>
        </main>
      </div>
    </>
  );
}
