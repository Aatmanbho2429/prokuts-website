import { useSyncExternalStore } from "react";

export const REDUCED = "(prefers-reduced-motion: reduce)";

/** Whether a media query matches. False on the server and for the first render, so the two always agree. */
export function useMedia(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const list = matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    () => matchMedia(query).matches,
    () => false,
  );
}
