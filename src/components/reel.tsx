"use client";

import { useInView } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { services } from "@/services";
import { scenes } from "./scenes/scenes";
import { REDUCED, useMedia } from "./use-media";
import s from "./reel.module.css";

/** The showreel. Service names are its chapters: the playing one stretches and fills as it runs. */
export function Reel() {
  const root = useRef<HTMLDivElement>(null);
  const inView = useInView(root, { amount: 0.4 });
  const reduce = useMedia(REDUCED);
  const [[active, previous], setCut] = useState([0, -1]);
  const [choice, setChoice] = useState<"play" | "pause" | null>(null);
  const [held, setHeld] = useState(false);
  const playing = inView && (choice ? choice === "play" : !reduce);

  const show = (i: number) => setCut(([now, before]) => (i === now ? [now, before] : [i, now]));

  useEffect(() => {
    if (!playing || held) return;
    const id = setTimeout(
      () => setCut(([now]) => [(now + 1) % services.length, now]),
      scenes[services[active].id].ms,
    );
    return () => clearTimeout(id);
  }, [active, playing, held]);

  useEffect(() => {
    const video = root.current?.querySelector("video");
    if (playing && services[active].id === "youtube") video?.play().catch(() => {});
    else video?.pause();
  }, [active, playing]);

  return (
    <div ref={root} className={s.reel} data-held={held || !playing}>
      <div className={s.stage}>
        {services.map(({ id }, i) => {
          const { Scene, bg } = scenes[id];
          const state = i === active ? "on" : i === previous ? "under" : "off";
          return (
            <div key={id} className={s.shot} data-state={state} data-play={state !== "off" && playing} style={{ background: bg }}>
              <div className={s.frame}>
                <Scene />
              </div>
            </div>
          );
        })}
      </div>

      <ul className={s.list} onPointerLeave={() => setHeld(false)} onBlur={() => setHeld(false)}>
        {services.map(({ id, name, short }, i) => (
          <li key={id} data-on={i === active}>
            <Link
              href={`/services#${id}`}
              style={{ "--ms": `${scenes[id].ms}ms` } as CSSProperties}
              onPointerEnter={(e) => {
                if (e.pointerType !== "mouse") return;
                show(i);
                setHeld(true);
              }}
              onFocus={() => {
                show(i);
                setHeld(true);
              }}
            >
              {name}
            </Link>
            <p>{short}</p>
          </li>
        ))}
      </ul>

      <p className={s.note}>
        Sample work for Aadha Cup, a tea stall we made up.
        <button type="button" onClick={() => setChoice(playing ? "pause" : "play")}>
          {playing ? "Pause" : "Play"}
        </button>
      </p>
    </div>
  );
}
