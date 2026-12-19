import { ViewTransition, type ReactNode } from "react";

/**
 * Wraps the part of a page that changes between routes. On navigation the old
 * content fades out quickly and the new content rises in, while the header and
 * rail stay put — so moving between pages feels like one continuous page.
 */
export function PageContent({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
