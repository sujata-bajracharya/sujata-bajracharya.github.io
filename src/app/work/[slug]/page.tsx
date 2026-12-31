import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition, type ReactNode } from "react";
import { Artwork } from "@/components/Artwork";
import { PageContent } from "@/components/PageContent";
import { Rail } from "@/components/Rail";
import { Reveal } from "@/components/Reveal";
import { SiteHeader } from "@/components/SiteHeader";
import { getNextProject, getProject, projects, site } from "@/content/site";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: `${p.title} — ${site.name}`, description: p.summary, type: "article", url: `/work/${p.slug}` },
  };
}

export default async function CaseStudy({ params }: Params) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const next = getNextProject(slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title,
    headline: p.headline,
    description: p.summary,
    creator: { "@type": "Person", name: site.name },
    dateCreated: p.years.slice(0, 4),
    url: `${site.url}/work/${p.slug}`,
  };

  // The first gallery item: a walkthrough video or artwork, shown right after the problem statement.
  const media = p.gallery[0] ? (
    <figure className="mt-20 md:mt-28">
      <Reveal className="overflow-hidden rounded-[6px]">
        {p.gallery[0].video ? (
          <video
            src={p.gallery[0].video}
            poster={p.gallery[0].poster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={p.gallery[0].caption}
            className="aspect-[16/9] w-full object-cover"
          />
        ) : (
          <Artwork kind={p.gallery[0].kind} palette={p.palette} label={p.gallery[0].caption} seed={1} className="aspect-[16/9] w-full" />
        )}
      </Reveal>
      <figcaption className="mt-3 text-small text-muted">{p.gallery[0].caption}</figcaption>
    </figure>
  ) : null;

  return (
    <>
      <SiteHeader
        center={
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 font-mono text-small uppercase tracking-[0.02em]">
              <li>
                <Link href="/" className="text-muted transition-colors hover:text-ink">
                  Index
                </Link>
              </li>
              <li aria-hidden className="text-line">
                /
              </li>
              <li aria-current="page">{p.title}</li>
            </ol>
          </nav>
        }
      />
      <div className="w-full min-w-0 overflow-x-hidden lg:grid lg:grid-cols-[var(--rail)_1fr]">
        <Rail
          label="Project details"
          top={
            <dl className="grid grid-cols-2 gap-x-6 gap-y-6 text-body lg:grid-cols-1">
              <Fact term="Role">
                {p.role}
                <br />
                <span className="text-muted">{p.years}</span>
              </Fact>
              <Fact term="Scope">{p.scope.join("\n")}</Fact>
              <Fact term="Industry">{p.industry.join("\n")}</Fact>
              <Fact term="Team">{p.team}</Fact>
            </dl>
          }
        />

        <main id="main" className="relative min-w-0 px-[var(--gutter)] pb-24 lg:col-start-2 lg:pt-20">
          <span className="frame-rule absolute inset-y-0 left-0 hidden w-px lg:block" aria-hidden />
          <PageContent>

          <article>
            <ViewTransition name={`cover-${p.slug}`} share="morph" default="none">
            <div className="overflow-hidden rounded-[6px]">
              {p.banner ? (
                <img
                  src={p.banner}
                  alt={`${p.title} homepage shown in a browser window`}
                  className="aspect-[16/10] w-full object-cover"
                />
              ) : p.coverVideo ? (
                <video
                  src={p.coverVideo}
                  poster={p.coverImage}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={`${p.title} — key visual`}
                  className="aspect-[16/10] w-full object-cover"
                />
              ) : p.coverImage ? (
                <img src={p.coverImage} alt={`${p.title} — key visual`} className="aspect-[16/10] w-full object-cover" />
              ) : (
                <Artwork kind={p.cover} palette={p.palette} label={`${p.title} — key visual`} className="aspect-[16/10] w-full" />
              )}
            </div>
            </ViewTransition>

            <header className="mx-auto mt-14 max-w-[44rem] md:mt-20">
              <p className="meta">
                {p.category}, {p.years}
              </p>
              <h1 className="mt-4 font-serif text-title tracking-[-0.025em] text-balance md:text-[clamp(2.25rem,1rem+3vw,3.75rem)]">
                {p.headline}
              </h1>
              <p className="mt-6 text-lead text-muted">{p.summary}</p>
            </header>

            <Block title="Context">{p.context}</Block>
            <Block title="The problem">{p.challenge}</Block>

            {media}

            {p.mobileApp && (
              <section aria-labelledby="mobile-app" className="mt-20 md:mt-28">
                <div className="mx-auto grid max-w-[44rem] gap-3 md:grid-cols-[10rem_1fr] md:gap-8">
                  <h2 id="mobile-app" className="meta pt-1.5">
                    Mobile app
                  </h2>
                  <p className="text-lead">{p.mobileApp.intro}</p>
                </div>

                <Reveal className="mt-10 overflow-hidden rounded-[6px] md:mt-14">
                  <img
                    src={p.mobileApp.mockup}
                    alt={`${p.title} mobile app: splash, sign-in, map, place and house-number screens`}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover"
                  />
                </Reveal>

                <figure className="mt-[var(--gutter)]">
                  <Reveal className="overflow-hidden rounded-[6px]">
                    <video
                      src={p.mobileApp.video}
                      poster={p.mobileApp.poster}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-label={p.mobileApp.caption}
                      className="aspect-[16/9] w-full object-cover"
                    />
                  </Reveal>
                  <figcaption className="mt-3 text-small text-muted">{p.mobileApp.caption}</figcaption>
                </figure>

                <ol className="mt-14 grid grid-cols-2 gap-x-[var(--gutter)] gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
                  {p.mobileApp.screens.map((s, i) => (
                    <li key={s.src}>
                      <Reveal delay={i * 0.06}>
                        <div className="rounded-[28px] bg-[#1c1c1e] p-[5px] shadow-[0_18px_40px_-20px_rgba(60,25,5,0.45)]">
                          <img
                            src={s.src}
                            alt={`${s.title} screen`}
                            loading="lazy"
                            width={645}
                            height={1398}
                            className="block aspect-[1290/2796] w-full rounded-[23px] object-cover"
                          />
                        </div>
                      </Reveal>
                      <p className="mt-4 flex items-baseline gap-2 text-small">
                        <span className="font-mono text-micro text-muted">{String(i + 1).padStart(2, "0")}</span>
                        <span className="font-medium">{s.title}</span>
                      </p>
                      <p className="mt-1 text-small text-muted">{s.caption}</p>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            <section aria-labelledby="approach" className="mx-auto mt-20 max-w-[44rem] md:mt-28">
              <h2 id="approach" className="meta">
                Approach
              </h2>
              <div className="mt-6 divide-y divide-line border-y border-line">
                {p.approach.map((a) => (
                  <div key={a.title} className="grid gap-2 py-6 md:grid-cols-[14rem_1fr] md:gap-8">
                    <h3 className="font-medium">{a.title}</h3>
                    <p className="text-muted">{a.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {p.visualSystem && (
              <section aria-labelledby="visual-system" className="mx-auto mt-20 max-w-[44rem] md:mt-28">
                <h2 id="visual-system" className="meta">
                  Visual system
                </h2>
                <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
                  {p.visualSystem.colors.map((c) => (
                    <li key={c.hex}>
                      <span className="block aspect-[3/2] rounded-[6px] ring-1 ring-ink/10" style={{ backgroundColor: c.hex }} aria-hidden />
                      <span className="mt-3 flex items-baseline justify-between gap-2 text-small">
                        <span className="font-medium">{c.name}</span>
                        <span className="font-mono text-micro uppercase text-muted">{c.hex}</span>
                      </span>
                      <span className="mt-1 block text-small text-muted">{c.use}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 space-y-4 text-muted">
                  {p.visualSystem.notes.map((n) => (
                    <p key={n.slice(0, 24)}>{n}</p>
                  ))}
                </div>
              </section>
            )}

            <div className="mt-20 grid gap-[var(--gutter)] md:mt-28 md:grid-cols-2">
              {p.gallery.slice(1).map((g, i) => (
                <figure key={g.caption}>
                  <Reveal className="overflow-hidden rounded-[6px]" delay={i * 0.1}>
                    <Artwork kind={g.kind} palette={p.palette} label={g.caption} seed={i + 2} shape="tall" className="aspect-[4/5] w-full" />
                  </Reveal>
                  <figcaption className="mt-3 text-small text-muted">{g.caption}</figcaption>
                </figure>
              ))}
            </div>

            <section aria-labelledby="outcomes" className="mx-auto mt-20 max-w-[44rem] md:mt-28">
              <h2 id="outcomes" className="meta">
                Outcomes
              </h2>
              <dl className="mt-6 grid gap-8 border-t border-ink pt-6 sm:grid-cols-3">
                {p.outcomes.map((o) => (
                  <div key={o.label}>
                    <dt className="sr-only">{o.label}</dt>
                    <dd>
                      <span className="block font-serif text-[clamp(2.5rem,1.5rem+2.5vw,3.5rem)] leading-none tracking-[-0.03em] tabular-nums">
                        {o.value}
                      </span>
                      <span className="mt-3 block text-small text-muted">{o.label}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <blockquote className="mx-auto mt-20 max-w-[44rem] border-l border-ink pl-6 font-serif text-[clamp(1.5rem,1rem+1.4vw,2.125rem)] leading-[1.25] tracking-[-0.015em] md:mt-28">
              {p.reflection}
            </blockquote>
          </article>

          <nav aria-label="Next project" className="mt-28 border-t border-ink pt-6 md:mt-36">
            <Link href={`/work/${next.slug}`} className="group grid items-end gap-6 md:grid-cols-[1fr_minmax(0,22rem)]">
              <div>
                <p className="meta">Next project</p>
                <p className="mt-3 font-serif text-[clamp(2.5rem,1rem+5vw,6rem)] leading-[0.95] tracking-[-0.04em]">
                  <span className="ulink">{next.title}</span>
                </p>
                <p className="mt-3 text-muted">
                  {next.category}, {next.years}
                </p>
              </div>
              <div className="overflow-hidden rounded-[6px]">
                <div className="transition-transform duration-[1200ms] ease-[var(--ease-out-quint)] group-hover:scale-[1.04]">
                  {next.coverVideo ? (
                    <video
                      src={next.coverVideo}
                      poster={next.coverImage}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-label={`${next.title} preview`}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  ) : next.coverImage ? (
                    <img src={next.coverImage} alt={`${next.title} preview`} className="aspect-[16/10] w-full object-cover" />
                  ) : (
                    <Artwork kind={next.cover} palette={next.palette} label={`${next.title} preview`} className="aspect-[16/10] w-full" />
                  )}
                </div>
              </div>
            </Link>
          </nav>
          </PageContent>
        </main>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}

function Fact({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-muted">{term}</dt>
      <dd className="whitespace-pre-line">{children}</dd>
    </div>
  );
}

function Block({ title, children }: { title: string; children: string[] }) {
  return (
    <section className="mx-auto mt-16 grid max-w-[44rem] gap-3 md:mt-20 md:grid-cols-[10rem_1fr] md:gap-8">
      <h2 className="meta pt-1.5">{title}</h2>
      <div className="space-y-4 text-lead">
        {children.map((t) => (
          <p key={t.slice(0, 24)}>{t}</p>
        ))}
      </div>
    </section>
  );
}
