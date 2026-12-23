/**
 * Duotone feature illustrations in the Saffron Kitchen palette.
 * Each has a small looping animation (steam, bobbing tiffin, swaying lamp)
 * defined in globals.css (.art-*) and disabled under reduced motion.
 */

const C = {
  green: "var(--color-primary)",
  greenDark: "var(--color-primary-dark)",
  greenSoft: "var(--color-primary-soft)",
  saffron: "var(--color-accent)",
  saffronSoft: "var(--color-accent-soft)",
  saffronInk: "var(--color-accent-ink)",
  cream: "var(--color-cream)",
  line: "var(--color-line)",
};

function Steam({ x, y, delay }: { x: number; y: number; delay: string }) {
  return (
    <path
      className="art-steam"
      style={{ animationDelay: delay }}
      d={`M${x} ${y} c-7 -8 7 -13 0 -22 c-6 -7 5 -11 1 -17`}
      fill="none"
      stroke={C.saffronInk}
      strokeOpacity="0.55"
      strokeWidth="4"
      strokeLinecap="round"
    />
  );
}

export function FreshBowlArt() {
  return (
    <svg viewBox="0 0 160 160" aria-hidden className="size-full">
      <circle cx="80" cy="84" r="66" fill={C.greenSoft} />
      <Steam x={62} y={66} delay="0s" />
      <Steam x={80} y={62} delay="0.8s" />
      <Steam x={98} y={66} delay="1.6s" />
      {/* rice mound */}
      <ellipse cx="80" cy="86" rx="46" ry="10" fill="#fffaf0" />
      <circle cx="66" cy="82" r="9" fill="#fffaf0" />
      <circle cx="80" cy="78" r="11" fill="#fffaf0" />
      <circle cx="95" cy="82" r="9" fill="#fffaf0" />
      {/* curry-leaf garnish */}
      <path d="M84 76 q14 -14 26 -8 q-10 14 -26 8z" fill={C.green} />
      <path d="M84 76 q4 -18 -8 -24 q-6 14 8 24z" fill={C.greenDark} />
      <circle cx="70" cy="80" r="3" fill={C.saffron} />
      {/* bowl */}
      <path d="M28 88 h104 a52 44 0 0 1 -104 0z" fill={C.saffron} />
      <path d="M33 104 h94" stroke={C.saffronSoft} strokeWidth="5" strokeLinecap="round" />
      <path d="M41 116 h78" stroke={C.saffronInk} strokeOpacity="0.35" strokeWidth="4" strokeLinecap="round" />
      <rect x="62" y="128" width="36" height="8" rx="4" fill={C.greenDark} />
    </svg>
  );
}

export function TiffinArt() {
  return (
    <svg viewBox="0 0 160 160" aria-hidden className="size-full">
      <circle cx="80" cy="84" r="66" fill={C.saffronSoft} />
      {/* speed lines */}
      <g stroke={C.saffronInk} strokeOpacity="0.5" strokeWidth="4" strokeLinecap="round">
        <path className="art-speed" d="M12 74 h22" />
        <path className="art-speed" style={{ animationDelay: "0.3s" }} d="M6 92 h28" />
        <path className="art-speed" style={{ animationDelay: "0.6s" }} d="M14 110 h20" />
      </g>
      <g className="art-bob">
        {/* handle + side clamps */}
        <path d="M58 46 v-12 a22 22 0 0 1 44 0 v12" fill="none" stroke={C.greenDark} strokeWidth="6" strokeLinecap="round" />
        {/* lid */}
        <rect x="50" y="42" width="60" height="12" rx="6" fill={C.greenDark} />
        {/* three tiers */}
        {[56, 82, 108].map((y, i) => (
          <g key={y}>
            <rect x="48" y={y} width="64" height="24" rx="7" fill={i === 1 ? C.saffron : C.green} />
            <path d={`M56 ${y + 7} h48`} stroke={i === 1 ? C.saffronSoft : C.greenSoft} strokeOpacity="0.7" strokeWidth="3" strokeLinecap="round" />
          </g>
        ))}
        <path d="M44 50 v80 M116 50 v80" stroke={C.greenDark} strokeWidth="4" strokeLinecap="round" />
        <circle cx="44" cy="90" r="4" fill={C.saffronInk} />
        <circle cx="116" cy="90" r="4" fill={C.saffronInk} />
      </g>
    </svg>
  );
}

export function DiningArt() {
  return (
    <svg viewBox="0 0 160 160" aria-hidden className="size-full">
      <circle cx="80" cy="84" r="66" fill={C.greenSoft} />
      {/* warm glow */}
      <ellipse className="art-glow" cx="80" cy="104" rx="56" ry="16" fill={C.saffron} />
      {/* swaying pendant lamp */}
      <g className="art-swing">
        <path d="M80 6 v34" stroke={C.greenDark} strokeWidth="3" />
        <path d="M60 58 q20 -26 40 0z" fill={C.saffron} />
        <rect x="58" y="56" width="44" height="5" rx="2.5" fill={C.saffronInk} />
        <circle cx="80" cy="64" r="5" fill="#fff6dc" />
      </g>
      {/* plates and glass */}
      <ellipse cx="54" cy="106" rx="20" ry="6" fill="#ffffff" />
      <ellipse cx="54" cy="104" rx="10" ry="3" fill={C.saffronSoft} />
      <ellipse cx="106" cy="106" rx="20" ry="6" fill="#ffffff" />
      <ellipse cx="106" cy="104" rx="10" ry="3" fill={C.saffronSoft} />
      <path d="M78 90 h8 l-1 16 h-6z" fill="#ffffff" stroke={C.line} strokeWidth="1.5" />
      {/* table */}
      <rect x="22" y="112" width="116" height="8" rx="4" fill={C.greenDark} />
      <path d="M36 120 v18 M124 120 v18" stroke={C.greenDark} strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}
