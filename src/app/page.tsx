import { Intro } from "@/components/Intro";
import { PageContent } from "@/components/PageContent";
import { Rail } from "@/components/Rail";
import { Contact } from "@/components/Sections";
import { WorkIndex } from "@/components/WorkIndex";

export default function Home() {
  return (
    <div className="w-full min-w-0 overflow-x-clip lg:grid lg:grid-cols-[var(--rail)_1fr]">
      <Rail label="Introduction" top={<Intro />} />
      <main id="main" className="relative min-w-0 px-[var(--gutter)] pb-24 lg:col-start-2 lg:pt-20">
        <span className="frame-rule absolute inset-y-0 left-0 hidden w-px lg:block" aria-hidden />
        <PageContent>
          <WorkIndex />
          <div className="mt-24 border-t border-line pt-5 md:mt-32">
            <Contact />
          </div>
        </PageContent>
      </main>
    </div>
  );
}
