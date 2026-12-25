import { reelClip } from "@/media";
import { Play } from "./play";
import { scenes } from "./scenes/scenes";
import s from "./raw.module.css";

/* What people send us, next to what they get back. The finished side reuses the service scenes. */

const art = { viewBox: "0 0 800 800", preserveAspectRatio: "xMidYMid slice", className: s.art } as const;

function Footage() {
  return (
    <>
      <video className={s.flat} src={`${reelClip.small ?? reelClip.src}#t=0.1`} muted playsInline preload="auto" />
      <svg {...art}>
        <path
          d="M70 210v-70h70M560 140h70v70M70 590v70h70M560 660h70v-70M350 372v56M322 400h56"
          fill="none"
          stroke="#f6f4f3"
          strokeWidth="6"
        />
        <circle cx="112" cy="194" r="13" fill="#d0303e" />
        <g fill="#f6f4f3" fontSize="34" fontWeight="650">
          <text x="136" y="206">
            REC
          </text>
          <text x="98" y="632" className={s.figures}>
            00:41:07
          </text>
        </g>
      </svg>
    </>
  );
}

/** February 2027, which starts on a Monday. The 14th is circled. */
function Calendar() {
  return (
    <svg {...art}>
      <path d="M-400-400H1200V1200H-400z" fill="#d3cac5" />
      <circle cx="400" cy="112" r="9" fill="#2b3131" />
      <g transform="rotate(-2 400 112)">
        <path d="M400 112 330 158M400 112l70 46" stroke="#2b3131" strokeWidth="4" />
        <path d="M158 164h500v560H158z" fill="#9c8f88" />
        <path d="M150 156h500v560H150z" fill="#f6f4f3" />
        <path d="M150 156h500v122H150z" fill="#6b0c16" />
        <text className={s.cond} x="178" y="250" fontSize="98" fill="#f6f4f3">
          February
        </text>
        <g fontSize="44" fontWeight="600" textAnchor="middle" className={s.figures}>
          {Array.from({ length: 28 }, (_, i) => i + 1).map((day) => (
            <text key={day} x={190 + (day % 7) * 70} y={346 + Math.floor(day / 7) * 82} fill={day % 7 ? "#020100" : "#a41623"}>
              {day}
            </text>
          ))}
        </g>
        <path
          d="M226 462C188 442 140 462 138 500c-2 40 60 52 92 30 30-22 16-64-24-70-34-4-66 12-70 44"
          fill="none"
          stroke="#2b3131"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/** Half a cup, drawn in pencil on the back of a tea bill. */
function Bill() {
  return (
    <svg {...art}>
      <path d="M-400-400H1200V1200H-400z" fill="#9aa3a3" />
      <g transform="rotate(4 400 400)">
        <path d="M168 34h484v760H168z" fill="#7b8585" />
        <path d="M158 20l22 14 22-14 22 14 22-14 22 14 22-14 22 14 22-14 22 14 22-14 22 14 22-14 22 14 22-14 22 14 22-14 22 14 22-14 22 14 22-14 22 14 22-14V790H158z" fill="#fdfcfb" />
        <g transform="matrix(-1 0 0 1 800 0)" fontSize="26" fontWeight="600" opacity=".12">
          <text x="190" y="120">Cutting chai x 2</text>
          <text x="520" y="120">20.00</text>
          <text x="190" y="160">Bun maska x 1</text>
          <text x="520" y="160">30.00</text>
          <text x="190" y="730" fontSize="40">TOTAL</text>
          <text x="486" y="730" fontSize="40">50.00</text>
        </g>
        <g fill="none" stroke="#c26c35" opacity=".34">
          <circle cx="540" cy="608" r="86" strokeWidth="10" />
          <path d="M448 640a96 96 0 0 0 150 48" strokeWidth="5" />
        </g>
        <g fill="none" stroke="#2b3131" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M214 246C276 232 390 236 462 248C454 320 446 398 432 482C424 512 396 510 338 512C288 514 262 512 254 486C240 408 226 324 214 246Z" />
          <path d="M222 254C300 242 380 244 456 240M226 262C238 344 246 412 262 488" strokeWidth="4" />
          <path d="M236 388C300 372 380 350 446 338" />
          <path
            d="M248 416l26-34M254 450l62-76M262 482l96-120M292 494l108-140M328 498l108-142M364 500l70-92M400 500l28-38"
            strokeWidth="5"
          />
          <path d="M508 262l26-20c-2 32-2 60-1 92M588 226C572 280 552 334 534 392M584 346c8-28 52-26 48 4c-4 26-36 38-52 62c18-4 38-4 58-2" />
          <path d="M206 566C300 552 430 556 470 550M240 590C320 580 380 582 440 576" strokeWidth="5" />
        </g>
      </g>
    </svg>
  );
}

const pairs = [
  { id: "youtube", Raw: Footage },
  { id: "wedding", Raw: Calendar },
  { id: "logo", Raw: Bill },
] as const;

export function RawToDone() {
  return (
    <div className={s.row} aria-hidden>
      {pairs.map(({ id, Raw }, i) => {
        const { Scene, bg } = scenes[id];
        return (
          <div key={id} className={s.panel} style={{ background: bg }}>
            <Play once delay={1100 + i * 650} className={s.play}>
              <Scene />
              <div className={s.blade}>
                <div className={s.raw}>
                  <Raw />
                </div>
              </div>
            </Play>
          </div>
        );
      })}
    </div>
  );
}
