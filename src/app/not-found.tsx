import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex min-h-dvh flex-col justify-end px-[var(--gutter)] pb-16">
        <p className="meta">Error 404</p>
        <h1 className="mt-4 max-w-[14ch] font-serif text-display tracking-[-0.045em]">This page isn’t in the archive.</h1>
        <p className="mt-8 text-lead text-muted">
          The link may be old or mistyped.{" "}
          <Link href="/" className="ulink text-ink">
            Go to the index
          </Link>{" "}
          or press ⌘K to search.
        </p>
      </main>
    </>
  );
}
