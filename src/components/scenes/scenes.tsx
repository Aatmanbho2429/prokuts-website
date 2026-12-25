import { reelClip } from "@/media";
import { Lettering } from "../lettering";
import { Auto, Glass } from "./parts";
import s from "./scenes.module.css";

/*
 * One small piece of finished work per service, drawn in code.
 * Each scene rests on its last frame, and plays from the start when a parent has data-play="true".
 */

const INK = "#020100";
const PAPER = "#f6f4f3";
const RED = "#a41623";
const AMBER = "#f9a620";

const art = {
  viewBox: "0 0 800 800",
  preserveAspectRatio: "xMidYMid slice",
  className: s.art,
  "aria-hidden": true,
} as const;

/** YouTube editing: the same line before and after the filler is cut. */
function YouTube() {
  return (
    <div className={s.youtube}>
      <div className={s.frame}>
        <video
          className={s.shot}
          src={reelClip.small ?? reelClip.src}
          poster={reelClip.poster}
          muted
          playsInline
          preload="none"
        />
      </div>
      <p className={s.rough}>
        <span>So</span> <span>umm</span> <span>basically</span>
      </p>
      <p className={s.fine}>
        <span>You won’t</span> <span>believe this.</span>
      </p>
    </div>
  );
}

/** Logo: drawn on its guides, then shown shrinking to a profile picture. */
function Logo() {
  const badge = (x: number, y: number, r: number) => (
    <g transform={`translate(${x} ${y}) scale(${r / 200})`}>
      <circle r="200" fill={PAPER} />
      <g transform="translate(-96 -116) scale(.96)">
        <Glass glass={RED} chai={RED} />
      </g>
    </g>
  );
  return (
    <svg {...art}>
      <g className={s.sketch} fill="none" stroke={PAPER}>
        <path
          className={s.guides}
          d="M400-200V1000M-200 208H800M-200 402H800M-200 594H800M197-200 319 1000M603-200 481 1000"
          strokeWidth="1.5"
        />
        <circle className={s.guides} cx="400" cy="400" r="264" strokeWidth="1.5" />
        <path
          className={s.draw}
          pathLength="1"
          d="M400 208H592L545 560Q541 594 510 594H290Q259 594 255 560L208 208H400"
          strokeWidth="25"
          strokeLinejoin="round"
        />
        <path className={s.pour} d="M263 432 536 354 512 546Q510 566 493 566H307Q290 566 288 546Z" fill={PAPER} stroke="none" />
      </g>
      <g className={s.reveal}>
        {badge(334, 322, 190)}
        {badge(594, 450, 62)}
        {badge(686, 494, 18)}
        <text className={s.cond} x="142" y="672" fontSize="136" fill={PAPER}>
          Aadha Cup
        </text>
      </g>
    </svg>
  );
}

/** Poster: close, closer to the street, then across the road. The words hold at every distance. */
function Poster() {
  return (
    <svg {...art}>
      <g className={s.camera}>
        <path d="M-900-900H1700V622H-900z" fill="#4c5454" />
        <path d="M-900 566H1700V622H-900z" fill="#2b3131" />
        <path d="M-900 622H1700V662H-900z" fill="#d3cac5" />
        <path d="M-900 662H1700V694H-900z" fill={PAPER} />
        <path d="M-900 678H1700" stroke={INK} strokeWidth="32" strokeDasharray="64" />
        <path d="M-900 694H1700V1700H-900z" fill="#14110f" />
        <path d="M248 98h320v450H248z" fill="#2b3131" />
        <path d="M240 90h320v450H240z" fill={AMBER} />
        <text className={s.cond} x="258" y="252" fontSize="184" fill={INK}>
          Chai.
        </text>
        <g transform="translate(320 278) scale(.8 .7)">
          <Glass glass={INK} chai={RED} />
        </g>
        <path d="M240 474h320v66H240z" fill={INK} />
        <text className={s.cond} x="262" y="527" fontSize="60" fill={AMBER}>
          40 steps
        </text>
        <path d="M470 507h62m-22-21 22 21-22 21" stroke={AMBER} strokeWidth="9" fill="none" />
        <g className={s.passing}>
          <g transform="translate(330 552)">
            <Auto />
          </g>
        </g>
      </g>
    </svg>
  );
}

/** Ad post: a feed flicks past and stops on the offer. */
function Ad() {
  return (
    <svg {...art}>
      <g className={s.feed}>
        {[-1240, -610, 790].map((y) => (
          <g key={y} transform={`translate(180 ${y})`} fill="#d3cac5">
            <circle cx="28" cy="28" r="24" />
            <path d="M66 18h150v20H66zM0 72h440v440H0zM0 534h300v18H0z" />
          </g>
        ))}
        <circle cx="208" cy="92" r="26" fill={RED} />
        <g transform="translate(195 75) scale(.13)">
          <Glass chai={PAPER} />
        </g>
        <text x="248" y="101" fontSize="28" fontWeight="700" fill={INK}>
          aadhacup
        </text>
        <path d="M180 134h440v520H180z" fill={RED} />
        <g className={s.cond} fill={PAPER}>
          <text x="204" y="262" fontSize="148">
            Two
          </text>
          <text x="204" y="378" fontSize="148">
            cutting.
          </text>
          <text x="200" y="626" fontSize="318" fill={AMBER}>
            ₹20
          </text>
        </g>
        <g transform="translate(410 156) scale(.44)">
          <g className={s.clinkL}>
            <Glass />
          </g>
        </g>
        <g transform="translate(512 156) scale(.44)">
          <g className={s.clinkR}>
            <Glass />
          </g>
        </g>
        <path d="M180 654h440v72H180z" fill={AMBER} />
        <text x="204" y="700" fontSize="30" fontWeight="700" fill={INK}>
          Get directions
        </text>
        <path d="M574 676l14 14-14 14" stroke={INK} strokeWidth="5" fill="none" />
        <circle className={s.tap} cx="540" cy="690" r="44" fill={INK} />
      </g>
    </svg>
  );
}

const ARCH =
  "M30 410V176Q30 146 52 138 48 112 78 106 80 80 108 78 116 54 138 54 148 38 150 22 152 38 162 54 184 54 192 78 220 80 222 106 252 112 248 138 270 146 270 176V410z";

function Door({ side }: { side: "left" | "right" }) {
  return (
    <svg viewBox={side === "left" ? "0 0 150 430" : "150 0 150 430"} className={`${s.door} ${s[side]}`} aria-hidden>
      <path d="M0 0h300v430H0z" fill={RED} />
      <path d="M9 9h282v412H9z" fill="none" stroke={AMBER} strokeWidth="2" />
      <path d={ARCH} fill="none" stroke={AMBER} strokeWidth="3" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d="M150 206q-19-24 0-46 19 22 0 46" transform={`rotate(${i * 30} 150 236)`} fill={AMBER} />
      ))}
      <circle cx="150" cy="236" r="20" fill="none" stroke={AMBER} strokeWidth="4" />
    </svg>
  );
}

/** Wedding card: the gatefold opens on the names. */
function Wedding() {
  return (
    <div className={s.wedding}>
      <svg {...art}>
        {Array.from({ length: 181 }, (_, i) => {
          const y = 34 + 74 * Math.sin(((i % 12) / 12) * Math.PI);
          return <circle key={i} cx={i * 20 - 1400} cy={y.toFixed(1)} r="17" fill={i % 3 ? AMBER : "#c26c35"} />;
        })}
        {[60, 190, 285, 520, 630, 745].map((x, i) => (
          <circle key={x} className={s.petal} style={{ animationDelay: `${700 + i * 170}ms` }} cx={x} cy={i % 2 ? 730 : 688} r="9" fill={AMBER} />
        ))}
      </svg>
      <div className={s.card}>
        <svg viewBox="0 0 300 430" aria-hidden>
          <path d="M0 0h300v430H0z" fill={PAPER} />
          <path d={ARCH} fill="none" stroke={AMBER} strokeWidth="3" />
          <svg x="68" y="130" width="164" height="46">
            <g className={s.write} color={RED}>
              <Lettering word="shubhVivah" />
            </g>
          </svg>
          <g className={s.names} textAnchor="middle" fill={INK}>
            <text x="150" y="250" fontSize="62">
              Meera
            </text>
            <text x="150" y="284" fontSize="24" fill={RED}>
              and
            </text>
            <text x="150" y="334" fontSize="62">
              Kabir
            </text>
            <text x="150" y="382" fontSize="18">
              Sunday, 14 February
            </text>
          </g>
        </svg>
        <Door side="left" />
        <Door side="right" />
      </div>
    </div>
  );
}

/** Animated video: an auto delivers chai to the moon. */
function Animation() {
  const stars = (n: number, seed: number) =>
    Array.from({ length: n }, (_, i) => (
      <circle key={i} cx={((i * 211 * seed) % 3200) - 1200} cy={((i * 137 * seed + 40) % 1000) - 100} r={1.5 + ((i * seed) % 3)} />
    ));
  return (
    <svg {...art}>
      <g fill={PAPER}>
        <g className={s.far} opacity=".55">
          {stars(92, 3)}
        </g>
        <g className={s.near}>{stars(44, 7)}</g>
      </g>
      <circle cx="430" cy="390" r="288" fill={PAPER} />
      <g fill="#d3cac5">
        <circle cx="318" cy="232" r="52" />
        <circle cx="560" cy="236" r="26" />
        <circle cx="600" cy="520" r="62" />
        <circle cx="352" cy="600" r="30" />
        <circle cx="470" cy="172" r="15" />
      </g>
      <g className={s.fly}>
        <g className={s.bob}>
          <g transform="translate(196 296) rotate(-9) scale(1.24)">
            <path className={s.flame} d="M24 128-70 140-30 152-104 166-26 172 26 178z" fill={AMBER} />
            <path className={s.flame} d="M24 142-34 156 26 170z" fill={RED} />
            <Auto />
          </g>
        </g>
      </g>
    </svg>
  );
}

/** Website: the plan, then the finished page wiped over it. */
function Website() {
  return (
    <div className={s.website}>
      <svg {...art}>
        <g fill={AMBER} stroke={INK} strokeWidth="4">
          <path d="M80 140h560v440H80z" />
          <path d="M80 184h560M112 236h250v44H112zM112 296h200v44H112zM112 366h140v44H112zM420 220h180v210H420zM420 220l180 210M600 220 420 430" />
          <path d="M112 470h150v84H112zM285 470h150v84H285zM458 470h150v84H458z" />
          <path d="M520 262h206v404H520z" />
          <path d="M520 300h206M540 320h166v150H540zM540 320l166 150M706 320 540 470M540 490h166v22H540zM540 526h110v22H540zM540 570h166v44H540z" />
        </g>
      </svg>
      <div className={s.wipe}>
        <svg {...art}>
          <path d="M-900-900H1700V1700H-900z" fill={AMBER} />
          <path d="M80 140h560v440H80z" fill={RED} />
          <path d="M80 140h560v44H80z" fill={INK} />
          <g transform="translate(98 148) scale(.11)">
            <Glass chai={PAPER} />
          </g>
          <text x="128" y="170" fontSize="21" fontWeight="700" fill={PAPER}>
            Aadha Cup
          </text>
          <g className={s.cond} fill={PAPER}>
            <text x="112" y="276" fontSize="84">
              Chai in
            </text>
            <text x="112" y="346" fontSize="84">
              4 minutes.
            </text>
          </g>
          <path d="M112 384h140v48H112z" fill={AMBER} />
          <text x="132" y="417" fontSize="25" fontWeight="700" fill={INK}>
            Order
          </text>
          <g transform="translate(396 228) scale(.8)">
            <Glass />
          </g>
          <path d="M80 466h560v114H80z" fill={PAPER} />
          <g fontSize="22" fontWeight="600" fill={INK}>
            {["Cutting ₹10", "Full cup ₹20", "Bun ₹30"].map((t, i) => (
              <text key={t} x={112 + i * 150} y="532">
                {t}
              </text>
            ))}
          </g>
          <path d="M514 256h218v416H514z" fill={INK} />
          <path d="M524 266h198v396H524z" fill={RED} />
          <g className={s.cond} fill={PAPER} fontSize="50">
            <text x="540" y="322">
              Chai in
            </text>
            <text x="540" y="364">
              4 minutes.
            </text>
          </g>
          <g transform="translate(556 398) scale(.67)">
            <Glass />
          </g>
          <path d="M540 594h166v52H540z" fill={AMBER} />
          <g fontSize="25" fontWeight="700" fill={INK} textAnchor="middle">
            <text className={s.order} x="623" y="629">
              Order
            </text>
            <text className={s.ordered} x="623" y="629">
              On its way
            </text>
          </g>
        </svg>
      </div>
      <svg {...art}>
        <path className={s.cursor} d="M664 622v50l12-11 9 20 10-5-9-19h16z" fill={INK} stroke={PAPER} strokeWidth="3" />
      </svg>
    </div>
  );
}

/** `bg` continues each scene past its frame when the frame is an odd shape. */
export const scenes = {
  youtube: { Scene: YouTube, bg: "#14110f", ms: 4200 },
  logo: { Scene: Logo, bg: RED, ms: 4200 },
  poster: { Scene: Poster, bg: "#4c5454", ms: 4400 },
  ad: { Scene: Ad, bg: "#e8e2df", ms: 3800 },
  wedding: { Scene: Wedding, bg: "#4a0810", ms: 4400 },
  animation: { Scene: Animation, bg: INK, ms: 4600 },
  website: { Scene: Website, bg: AMBER, ms: 4600 },
};
