/** Drawings shared by several scenes. All of it is made up for "Aadha Cup", a tea stall that does not exist. */

/** Half a glass of cutting chai. 200 x 260. */
export function Glass({ glass = "#f6f4f3", chai = "#c26c35" }: { glass?: string; chai?: string }) {
  return (
    <g>
      <path d="M44 146 156 114 146 222Q145 232 135 232H65Q55 232 54 222Z" fill={chai} />
      <path
        d="M18 10H182L160 230Q158 246 142 246H58Q42 246 40 230Z"
        fill="none"
        stroke={glass}
        strokeWidth="14"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** A Mumbai auto with a glass of chai as its passenger. Side on, facing right. 360 x 216. */
export function Auto() {
  return (
    <g>
      <path d="M70 92h20l10 62H78z" fill="#6b0c16" />
      <path d="M84 126h70v28H84zM186 122h42v32h-42z" fill="#a41623" />
      <g transform="translate(97 50) scale(.31)">
        <path d="M18 10H182L160 230Q158 246 142 246H58Q42 246 40 230Z" fill="#fff" />
        <Glass glass="#9aa3a3" />
      </g>
      <path d="M232 92l22 20" stroke="#020100" strokeWidth="7" strokeLinecap="round" />
      <path
        d="M26 88Q19 130 26 186H64Q64 158 92 158T120 186H254Q256 152 290 150L326 164Q334 128 306 108L270 96 244 38H226L250 100V150H178V46H162V150H74Q60 120 64 88Z"
        fill="#020100"
      />
      <path d="M22 96Q20 40 56 22 150 8 238 20 254 24 256 46L74 50Q62 70 66 96Z" fill="#f9a620" />
      <path d="M124 164h124l-5 9H126zM25 164h36l-3 9H26z" fill="#f9a620" />
      <path d="M304 118a11 11 0 0 1 16 20z" fill="#ffc86b" />
      {[92, 294].map((x) => (
        <g key={x}>
          <circle cx={x} cy="190" r="25" fill="#020100" />
          <circle cx={x} cy="190" r="10" fill="#d3cac5" />
        </g>
      ))}
    </g>
  );
}
