import { ViewTransition, type ReactNode } from "react";

/** Wraps a page so that moving between pages plays the site's cut. */
export function Page({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <main id="main">{children}</main>
    </ViewTransition>
  );
}
