"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { heroClips } from "@/media";
import { Btn } from "./btn";
import { Lettering } from "./lettering";
import { REDUCED, useMedia } from "./use-media";
import s from "./hero.module.css";

export function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const inView = useInView(stage);
  const reduce = useMedia(REDUCED);
  const [clip, setClip] = useState(0);
  const [started, setStarted] = useState(false);
  const [closed, setClosed] = useState(false);
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const paused = choice ? choice === "pause" : reduce;

  useEffect(() => {
    const video = videos.current[clip];
    if (!video) return;
    if (inView && !paused) video.play().catch(() => {});
    else video.pause();
  }, [clip, inView, paused]);

  /** Hard cut to the next clip. If it has not loaded yet, loop the current one. */
  function next() {
    const current = videos.current[clip];
    const i = (clip + 1) % heroClips.length;
    const ready = (videos.current[i]?.readyState ?? 0) >= 3;
    if (current) current.currentTime = heroClips[clip].from;
    if (!ready) return;
    current?.pause();
    setClip(i);
  }

  /** Click anywhere: the blade shuts the gap, then it opens on another clip. */
  function cut(event: MouseEvent) {
    if (closed || (event.target as Element).closest("a, button")) return;
    setClosed(true);
    setTimeout(() => {
      next();
      setClosed(false);
    }, 200);
  }

  return (
    <section className={s.hero}>
      <div ref={stage} className={s.stage} data-closed={closed} onClick={cut}>
        <div className={s.footage} aria-hidden>
          {heroClips.map((c, i) => (
            <video
              key={c.src}
              ref={(el) => {
                videos.current[i] = el;
              }}
              data-on={i === clip}
              poster={c.poster}
              preload={i === 0 || started ? "auto" : "none"}
              muted
              playsInline
              onPlaying={() => setStarted(true)}
              onEnded={next}
              onTimeUpdate={(e) => {
                if (i === clip && e.currentTarget.currentTime >= c.to) next();
              }}
            >
              {c.small && <source src={c.small} media="(max-width: 900px)" />}
              <source src={c.src} />
            </video>
          ))}
        </div>
        <p className={s.caption} aria-hidden>
          <span>You film.</span> <span>We handle the timeline.</span>
        </p>

        <div className={s.curtain} />
        <div className={`${s.paper} ${s.l}`} />
        <div className={`${s.red} ${s.r}`} />
        <div className={s.blade} />

        <h1>
          <span className="sr-only">You shoot. We Kut.</span>
          <span className={`${s.you} ${s.l}`}>
            <Lettering word="you" />
            <Lettering word="shoot" />
          </span>
          <span className={`${s.we} ${s.r}`}>
            <Lettering word="we" />
            <Lettering word="kut" />
          </span>
        </h1>
        <p className={`${s.sub} ${s.l}`}>We edit your YouTube videos, so you can get back to filming</p>
        <div className={`${s.pitch} ${s.r}`}>
          <p>
            Send us your raw footage. We cut it, clean up the sound, grade the colour and add captions. You get back a
            finished video, ready to upload.
          </p>
          <Btn href="/contact#book">Book your edit</Btn>
        </div>

        <button
          type="button"
          className={s.pause}
          aria-label={paused ? "Play background video" : "Pause background video"}
          onClick={() => setChoice(paused ? "play" : "pause")}
        >
          <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden>
            <path d={paused ? "M5 3v14l12-7z" : "M4 3h4v14H4zM12 3h4v14h-4z"} />
          </svg>
        </button>
      </div>
    </section>
  );
}
