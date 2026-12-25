"use client";

import { useInView, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { gradeClip } from "@/media";
import { REDUCED, useMedia } from "./use-media";
import s from "./checks.module.css";

const steps = [
  {
    title: "The first ten seconds",
    text: "We open on your strongest moment, so viewers know right away why they should stay.",
  },
  {
    title: "The dead air",
    text: "We take out long pauses, repeats and false starts. The way you naturally talk stays in.",
  },
  {
    title: "The sound",
    text: "We bring down the fan, the traffic and the echo until your voice is the clearest thing in the video.",
  },
  {
    title: "The colour",
    text: "We match clips from different cameras and different days, so they look like one video.",
  },
  {
    title: "The captions",
    text: "We make them big enough to read on a phone, on a bus, with the sound off.",
  },
];

/** Widths are a share of the raw length. `x` is where the clip starts: raw, best clip first, pauses gone. */
const clips = [
  { w: 10, x: [0, 11, 11], tint: "#56687a" },
  { w: 11, x: [10, 21, 21] },
  { w: 19, x: [21, 32, 21], tint: "#77774a" },
  { w: 14, x: [40, 51, 40] },
  { w: 11, x: [54, 0, 0], tint: "#f9a620" },
  { w: 14, x: [65, 65, 40], tint: "#94593c" },
  { w: 12, x: [79, 79, 54] },
  { w: 9, x: [91, 91, 54], tint: "#6f6478" },
];

const captions = [0, 4, 7.5, 11.5, 16, 21.5, 25, 30, 34.5, 40.5, 45, 49, 54.5, 58.5];

/** Vertical strokes for one clip's audio, 10 units per percent of width. */
function wave(w: number, seed: number, size: number, gap: number) {
  let d = "";
  for (let i = 0; i * gap < w * 10; i++) {
    const h = size * (0.3 + 0.7 * Math.abs(Math.sin(i * 1.7 + seed) * Math.cos(i * 0.61 + seed * 2)));
    d += `M${i * gap + gap / 2} ${(30 - h).toFixed(1)}V${(30 + h).toFixed(1)}`;
  }
  return d;
}

export function Checks() {
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const inView = useInView(root);
  const reduce = useMedia(REDUCED);
  const [step, setStep] = useState(-1);
  const [split, setSplit] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({ target: root, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => setStep(v < 0.02 ? -1 : Math.min(4, Math.floor(v * 5))));

  // Each step plays the clip for a few seconds, then lets it rest.
  useEffect(() => {
    const clip = video.current;
    if (!inView || reduce) return;
    clip?.play().catch(() => {});
    const rest = setTimeout(() => clip?.pause(), 4500);
    return () => {
      clearTimeout(rest);
      clip?.pause();
    };
  }, [inView, reduce, step]);

  const state = step < 0 ? 0 : step < 1 ? 1 : 2;

  return (
    <div ref={root} className={s.track}>
      <div className={s.pin} data-step={step}>
        <ol className={s.steps}>
          {steps.map(({ title, text }, i) => (
            <li key={title} data-on={i === Math.max(step, 0)}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>

        <div className={s.monitor} style={split === null ? undefined : ({ "--split": `${split}%` } as CSSProperties)}>
          <video
            ref={video}
            src={gradeClip.src}
            poster={gradeClip.poster}
            preload={reduce ? "metadata" : "none"}
            muted
            playsInline
            aria-hidden
          />
          <div className={s.flat} data-dragged={split !== null} />

          <div className={s.ten} aria-hidden>
            {Array.from({ length: 10 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
          <p className={s.filler} aria-hidden>
            {["umm", "so yeah", "wait, again", "umm"].map((word, i) => (
              <span key={i}>{word}</span>
            ))}
          </p>
          <div className={s.faders} aria-hidden>
            {["Fan", "Traffic", "Echo", "You"].map((name) => (
              <span key={name}>
                <i />
                {name}
              </span>
            ))}
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={split ?? 64}
            onChange={(e) => setSplit(+e.target.value)}
            aria-label="Slide between raw and graded colour"
            disabled={step !== 3}
          />
          <div className={s.vertical} aria-hidden>
            <span>On a phone,</span>
            <span>on a bus,</span>
            <span>sound off.</span>
          </div>
        </div>

        <div className={s.timeline} aria-hidden>
          <div className={s.ruler}>
            {[0, 2, 4, 6, 8, 10, 12].map((m) => (
              <span key={m} style={{ left: `${(m / 12.667) * 100}%` }}>
                {m}:00
              </span>
            ))}
          </div>
          <div className={s.captions}>
            {captions.map((x, i) => (
              <i key={x} style={{ left: `${x}%`, width: `${(captions[i + 1] ?? 63) - x}%`, transitionDelay: `${i * 35}ms` }} />
            ))}
          </div>
          <div className={s.clips}>
            {clips.map(({ w, x, tint }, i) => (
              <div
                key={i}
                className={tint ? s.clip : `${s.clip} ${s.dead}`}
                style={{ width: `${w}%`, transform: `translateX(${(x[state] / w) * 100}%)`, zIndex: i === 4 ? 2 : 1 }}
              >
                <b style={{ "--tint": tint } as CSSProperties} />
                <svg viewBox={`0 0 ${w * 10} 60`} preserveAspectRatio="none">
                  <path className={s.noise} d={wave(w, i, 13, 2.4)} />
                  {tint && <path className={s.voice} d={wave(w, i + 3, 26, 5)} />}
                </svg>
              </div>
            ))}
            <span className={s.length} style={{ left: state === 2 ? "63%" : "100%" }}>
              {state === 2 ? "8:00" : "12:40"}
            </span>
            <span className={s.head} />
          </div>
        </div>
      </div>
    </div>
  );
}
