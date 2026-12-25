"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { REDUCED, useMedia } from "./use-media";

type Props = { className?: string; delay?: number; once?: boolean; children: ReactNode };

/** Plays the scene inside it each time it comes into view, or only the first time. */
export function Play({ className, delay = 0, once = false, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.45 });
  const reduce = useMedia(REDUCED);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!inView && once) return;
    const timer = setTimeout(() => setPlaying(inView), inView ? delay : 0);
    return () => clearTimeout(timer);
  }, [inView, delay, once]);

  useEffect(() => {
    const video = ref.current?.querySelector("video");
    if (inView && playing && !reduce) video?.play().catch(() => {});
    else video?.pause();
  }, [inView, playing, reduce]);

  return (
    <div ref={ref} className={className} data-play={playing}>
      {children}
    </div>
  );
}
