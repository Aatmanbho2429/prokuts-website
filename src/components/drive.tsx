"use client";

import dynamic from "next/dynamic";
import { useMedia } from "./use-media";
import s from "./drive.module.css";

const Folder = dynamic(() => import("./react-bits/Folder"), { ssr: false });

const files = [
  { name: "MVI_0412.MOV", tint: "#4c5454" },
  { name: "goa trip FINAL.mp4", tint: "#6b0c16" },
  { name: "diwali vlog (1).mov", tint: "#c26c35" },
  { name: "podcast raw 3hrs.mp4", tint: "#2b3131" },
];

/** A folder of forgotten footage. Click to spill it, drag a clip out, drop it back in. */
export function Drive() {
  const isWide = useMedia("(min-width: 800px)"); // a phone has room for three
  return (
    <div className={s.drive}>
      <Folder
        label="Edit later"
        color="#f9a620"
        paperColor="#f6f4f3"
        size={isWide ? 1.6 : 1}
        tabPosition="left"
        variant="matte"
        items={files.slice(isWide ? 0 : 1).map(({ name, tint }) => ({
          content: (
            <div className={s.file}>
              <div style={{ background: tint }}>
                <svg viewBox="0 0 20 20" fill="#f6f4f3" aria-hidden>
                  <path d="M6 3.5v13L16.5 10z" />
                </svg>
              </div>
              <span>{name}</span>
            </div>
          ),
        }))}
      />
    </div>
  );
}
