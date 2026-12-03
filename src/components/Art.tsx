import type { ReactNode } from "react";
import type { ArtSpec, Brows, Mood, PersonKey, Prop, SceneKey, Tone } from "../game/types";

/** Cut-paper palette shared by every card. */
export const C: Record<Tone | "ink" | "paper" | "wood", string> = {
  ink: "#1B1622",
  paper: "#F4EBDD",
  wood: "#8A5A3A",
  tang: "#EE7B3A",
  must: "#F2C14E",
  teal: "#2A9D8F",
  cobalt: "#4466C9",
  plum: "#7E4E9E",
  rose: "#E5576F",
  moss: "#6E9150",
  sand: "#E6D2B0",
  sky: "#9CCBEA",
  brick: "#B5443C",
  night: "#2B2F5A",
  mint: "#9ADBC5",
};

const ink = C.ink;
const SKIN = ["#F7D9C0", "#E9B98F", "#C98B5E", "#96603C", "#6B4127"];
const line = { stroke: ink, strokeWidth: 4, strokeLinecap: "round" as const, fill: "none" };

/* ─────────────────────────── people ─────────────────────────── */

type Hair = "cap" | "bun" | "flat" | "bob" | "bald" | "curly" | "long" | "side" | "beanie" | "blanket";

interface Face {
  skin: number;
  hair: string;
  style: Hair;
  top: string;
  tone: Tone;
  mood?: Mood;
  brows?: Brows;
  glasses?: boolean;
  facial?: "stache" | "beard";
  prop?: Prop;
}

/** Recurring characters keep one look and one card colour all night. */
const PEOPLE: Record<PersonKey, Face> = {
  dana: { skin: 3, hair: ink, style: "bun", top: C.cobalt, tone: "must", mood: "grin", brows: "up" },
  gareth: { skin: 0, hair: "#B8622C", style: "side", top: C.sand, tone: "moss", mood: "grin", facial: "beard" },
  kyle: { skin: 1, hair: "#4A3222", style: "flat", top: C.paper, tone: "cobalt", mood: "grin", prop: "shot" },
  desmond: { skin: 4, hair: ink, style: "cap", top: C.must, tone: "plum", mood: "smile", brows: "up", glasses: true, prop: "mic" },
  priya: { skin: 2, hair: ink, style: "long", top: C.night, tone: "rose", mood: "smirk" },
  beth: { skin: 0, hair: "#E0B04A", style: "bob", top: C.cobalt, tone: "sky", mood: "flat", brows: "up", prop: "wine" },
  pool: { skin: 4, hair: ink, style: "curly", top: C.rose, tone: "mint", mood: "grin", prop: "pool" },
  asker: { skin: 3, hair: "#3B2A20", style: "bob", top: C.plum, tone: "sand", mood: "smile", brows: "up", prop: "wine" },
  vest: { skin: 1, hair: "#2E211A", style: "side", top: C.paper, tone: "teal", mood: "grin", prop: "vest" },
  waver: { skin: 4, hair: "#2E211A", style: "bun", top: C.teal, tone: "sand", mood: "smile", brows: "up", prop: "wave" },
  josh: { skin: 0, hair: "#6B4526", style: "long", top: C.moss, tone: "brick", mood: "smile", facial: "stache", prop: "guitar" },
  neighbor: { skin: 0, hair: "#D8D2CC", style: "bald", top: C.plum, tone: "night", mood: "frown", brows: "angry", glasses: true, prop: "gown" },
  divorce: { skin: 1, hair: "#4A3222", style: "bun", top: C.must, tone: "teal", mood: "frown", brows: "worried", prop: "cup" },
  topper: { skin: 2, hair: "#B8622C", style: "curly", top: C.tang, tone: "sky", mood: "smirk", brows: "up" },
  blanket: { skin: 1, hair: ink, style: "blanket", top: C.sand, tone: "teal", mood: "o", brows: "up" },
  founder: { skin: 4, hair: ink, style: "flat", top: C.moss, tone: "mint", mood: "grin", brows: "up" },
  dj: { skin: 2, hair: C.must, style: "beanie", top: ink, tone: "brick", mood: "flat" },
  hugger: { skin: 3, hair: ink, style: "curly", top: C.tang, tone: "sky", mood: "o", brows: "worried" },
  nice: { skin: 0, hair: "#E0B04A", style: "cap", top: C.rose, tone: "teal", mood: "smile", brows: "up" },
  coatq: { skin: 4, hair: ink, style: "cap", top: C.rose, tone: "sand", mood: "o", brows: "worried" },
  cheese: { skin: 2, hair: ink, style: "bob", top: C.cobalt, tone: "mint", mood: "o", brows: "up", glasses: true },
  marcus: { skin: 2, hair: "#2E211A", style: "flat", top: C.brick, tone: "must", mood: "smirk", brows: "angry", facial: "stache" },
  sam: { skin: 3, hair: "#B8622C", style: "curly", top: C.mint, tone: "rose", mood: "grin", brows: "up" },
  mum: { skin: 3, hair: "#D8D2CC", style: "bob", top: C.brick, tone: "moss", mood: "smile", brows: "up", glasses: true, prop: "wine" },
  leon: { skin: 1, hair: "#2E211A", style: "side", top: C.cobalt, tone: "rose", mood: "grin", brows: "up", facial: "beard" },
  jess: { skin: 0, hair: "#E0B04A", style: "long", top: C.teal, tone: "sky", mood: "smile", brows: "up" },
  marco: { skin: 2, hair: ink, style: "flat", top: ink, tone: "plum", mood: "smirk", facial: "stache", prop: "wine" },
  bev: { skin: 4, hair: "#B8622C", style: "curly", top: C.rose, tone: "must", mood: "grin", brows: "up", prop: "mic" },
  kyle_f: { skin: 1, hair: "#4A3222", style: "long", top: C.paper, tone: "cobalt", mood: "grin", prop: "shot" },
  gareth_f: { skin: 0, hair: "#B8622C", style: "bob", top: C.sand, tone: "moss", mood: "grin" },
  desmond_f: { skin: 4, hair: ink, style: "curly", top: C.must, tone: "plum", mood: "smile", brows: "up", glasses: true, prop: "mic" },
  marcus_f: { skin: 2, hair: "#2E211A", style: "bun", top: C.brick, tone: "must", mood: "smirk", brows: "angry" },
  bev_m: { skin: 4, hair: "#B8622C", style: "flat", top: C.rose, tone: "must", mood: "grin", brows: "up", prop: "mic", facial: "stache" },
  vest_f: { skin: 1, hair: "#2E211A", style: "long", top: C.paper, tone: "teal", mood: "grin", prop: "vest" },
  founder_f: { skin: 4, hair: ink, style: "bun", top: C.moss, tone: "mint", mood: "grin", brows: "up" },
  sam_m: { skin: 3, hair: "#B8622C", style: "side", top: C.mint, tone: "rose", mood: "grin", brows: "up", facial: "beard" },
  hot_f: { skin: 2, hair: "#2E211A", style: "long", top: C.rose, tone: "plum", mood: "smirk", brows: "up" },
  hot_m: { skin: 1, hair: ink, style: "side", top: C.night, tone: "plum", mood: "smirk", brows: "up", facial: "beard" },
};

const FRINGE = "M56 94Q50 42 100 42Q150 42 144 94Q134 64 100 64Q66 64 56 94Z";

function hairFront(f: Face): ReactNode {
  switch (f.style) {
    case "side":
      return <path d="M55 96Q48 42 102 42Q152 44 145 92Q140 62 106 60Q84 60 74 76Q64 82 55 96Z" fill={f.hair} />;
    case "flat":
      return <path d="M57 84V54Q57 38 72 38H128Q143 38 143 54V84Q132 64 100 64Q68 64 57 84Z" fill={f.hair} />;
    case "curly":
      return (
        <g fill={f.hair}>
          <circle cx="60" cy="80" r="11" /><circle cx="66" cy="62" r="15" /><circle cx="84" cy="48" r="16" />
          <circle cx="106" cy="44" r="17" /><circle cx="127" cy="52" r="16" /><circle cx="139" cy="68" r="14" />
          <circle cx="142" cy="84" r="10" />
        </g>
      );
    case "bald":
      return <g fill={f.hair}><circle cx="57" cy="82" r="10" /><circle cx="143" cy="82" r="10" /></g>;
    case "beanie":
      return (
        <g>
          <path d="M54 80Q54 32 100 32Q146 32 146 80Z" fill={f.hair} />
          <rect x="50" y="68" width="100" height="18" rx="9" fill={f.hair} />
          <rect x="50" y="68" width="100" height="18" rx="9" fill={ink} opacity=".22" />
        </g>
      );
    case "blanket":
      return <path d="M52 92Q48 36 100 36Q152 36 148 92Q136 58 100 58Q64 58 52 92Z" fill={f.top} />;
    default:
      return <path d={FRINGE} fill={f.hair} />;
  }
}

function PropArt({ p, skin, top }: { p?: Prop; skin: string; top: string }) {
  const hand = <circle cx="156" cy="200" r="15" fill={skin} />;
  switch (p) {
    case "shot":
      return <g><path d="M140 150H172L167 192H145Z" fill={C.paper} opacity=".9" /><path d="M142.6 172H169.4L167 192H145Z" fill={C.must} />{hand}</g>;
    case "cup":
      return <g><path d="M136 138H176L170 194H142Z" fill={C.rose} /><rect x="133" y="133" width="46" height="9" rx="4.5" fill={C.paper} />{hand}</g>;
    case "pool":
      return (
        <g>
          <path d="M152 108L160 160" stroke={C.rose} strokeWidth="5" strokeLinecap="round" />
          <path d="M136 130H176L170 194H142Z" fill={C.paper} opacity=".55" />
          <path d="M138 152H174L170 194H142Z" fill="#2EC4E6" />
          {hand}
        </g>
      );
    case "wine":
      return (
        <g>
          <rect x="154" y="160" width="4.5" height="34" fill={C.paper} />
          <path d="M137 126H175Q175 164 156 164Q137 164 137 126Z" fill={C.paper} opacity=".6" />
          <path d="M138.5 142H173.5Q171 164 156 164Q141 164 138.5 142Z" fill={C.brick} />
          {hand}
        </g>
      );
    case "mic":
      return <g><rect x="149.5" y="148" width="13" height="50" rx="6" fill="#4B4558" /><circle cx="156" cy="140" r="16" fill={ink} /><path d="M146 136H166M146 144H166" stroke={C.paper} strokeWidth="2" opacity=".35" />{hand}</g>;
    case "phone":
      return <g><rect x="139" y="132" width="34" height="60" rx="7" fill={ink} /><rect x="143" y="137" width="26" height="44" rx="3" fill={C.sky} />{hand}</g>;
    case "bottle":
      return (
        <g>
          <rect x="149" y="92" width="14" height="34" rx="4" fill={C.paper} opacity=".75" />
          <rect x="140" y="118" width="32" height="76" rx="8" fill={C.paper} opacity=".75" />
          <path d="M140 150H172V186Q172 194 164 194H148Q140 194 140 186Z" fill={C.must} />
          {hand}
        </g>
      );
    case "wave":
      return (
        <g>
          <path d="M160 176L166 104" stroke={top} strokeWidth="22" strokeLinecap="round" />
          <circle cx="167" cy="90" r="16" fill={skin} />
          <path d="M190 72q7 13 1 27M147 66q-8 11-6 24" {...line} strokeWidth="3" />
        </g>
      );
    case "guitar":
      return (
        <g transform="rotate(-30 100 196)">
          <rect x="96" y="186" width="130" height="12" rx="4" fill="#5B3A21" />
          <rect x="216" y="181" width="24" height="22" rx="5" fill="#5B3A21" />
          <ellipse cx="76" cy="192" rx="46" ry="36" fill="#D99A45" />
          <circle cx="84" cy="192" r="12" fill={ink} />
        </g>
      );
    default:
      return null;
  }
}

function Portrait({ f }: { f: Face }) {
  const skin = SKIN[f.skin];
  const mood = f.mood ?? "smile";
  const my = f.facial === "stache" ? 6 : 0;
  return (
    <g>
      {f.style === "long" && <rect x="45" y="42" width="110" height="140" rx="52" fill={f.hair} />}
      {f.style === "bob" && <rect x="47" y="42" width="106" height="100" rx="46" fill={f.hair} />}
      {f.style === "bun" && <circle cx="100" cy="36" r="17" fill={f.hair} />}
      {f.style === "blanket" && <path d="M20 220Q22 22 100 22Q178 22 180 220Z" fill={f.top} />}
      <path d="M12 220Q16 158 100 158Q184 158 188 220Z" fill={f.top} />
      {f.prop === "vest" && <path d="M38 220Q42 168 82 160L100 204L118 160Q158 168 162 220Z" fill={C.night} />}
      {f.prop === "gown" && <path d="M70 162L100 206L130 162" fill="none" stroke={C.paper} strokeWidth="11" strokeLinejoin="round" opacity=".5" />}
      <rect x="85" y="120" width="30" height="50" rx="13" fill={skin} />
      <path d="M85 138Q100 152 115 138V126H85Z" fill={ink} opacity=".16" />
      <circle cx="57" cy="98" r="8" fill={skin} />
      <circle cx="143" cy="98" r="8" fill={skin} />
      <ellipse cx="100" cy="94" rx="43" ry="47" fill={skin} />
      {hairFront(f)}
      {f.facial === "beard" && <path d="M57 100Q58 148 100 148Q142 148 143 100Q134 126 100 126Q66 126 57 100Z" fill={f.hair} />}
      {f.facial === "stache" && <path d="M80 113Q100 100 120 113Q109 121 100 114Q91 121 80 113Z" fill={f.hair} />}

      {/* eyes */}
      {mood === "grin" ? (
        <g {...line}><path d="M76 98Q83 90 90 98" /><path d="M110 98Q117 90 124 98" /></g>
      ) : mood === "cry" ? (
        <g>
          <g {...line}><path d="M76 95Q83 102 90 95" /><path d="M110 95Q117 102 124 95" /></g>
          <path d="M80 104q-6 10 0 14q6-4 0-14ZM120 104q-6 10 0 14q6-4 0-14Z" fill={C.sky} />
        </g>
      ) : (
        <g fill={ink}><circle cx="83" cy="96" r={mood === "o" ? 5.5 : 4.5} /><circle cx="117" cy="96" r={mood === "o" ? 5.5 : 4.5} /></g>
      )}

      {/* brows */}
      {f.brows === "up" && <g {...line}><path d="M74 82Q83 75 92 82" /><path d="M108 82Q117 75 126 82" /></g>}
      {f.brows === "angry" && <g {...line}><path d="M73 79L92 86" /><path d="M127 79L108 86" /></g>}
      {f.brows === "worried" && <g {...line}><path d="M73 86L92 80" /><path d="M127 86L108 80" /></g>}

      {/* mouth */}
      <g transform={`translate(0 ${my})`}>
        {mood === "smile" && <path d="M87 114Q100 126 113 114" {...line} />}
        {mood === "grin" && (
          <>
            <path d="M84 112Q100 134 116 112Z" fill={ink} />
            <path d="M90 115.5H110" stroke={C.paper} strokeWidth="3.5" strokeLinecap="round" />
          </>
        )}
        {mood === "flat" && <path d="M90 118H110" {...line} />}
        {mood === "o" && <ellipse cx="100" cy="118" rx="6" ry="7.5" fill={ink} />}
        {mood === "frown" && <path d="M88 122Q100 111 112 122" {...line} />}
        {mood === "smirk" && <path d="M90 117Q104 122 114 110" {...line} />}
        {mood === "cry" && <path d="M87 124Q100 106 113 124Z" fill={ink} />}
      </g>

      {f.glasses && (
        <g stroke={ink} strokeWidth="3.5">
          <circle cx="83" cy="96" r="12.5" fill="#fff" fillOpacity=".28" />
          <circle cx="117" cy="96" r="12.5" fill="#fff" fillOpacity=".28" />
          <path d="M95.5 96H104.5" fill="none" />
        </g>
      )}
      <PropArt p={f.prop} skin={skin} top={f.top} />
    </g>
  );
}

/* ─────────────────────────── scenes ─────────────────────────── */

const txt = (size: number, fill: string = C.paper) => ({
  textAnchor: "middle" as const,
  fontSize: size,
  fontWeight: 800,
  fill,
  style: { fontFamily: "var(--font-ui)" },
});

function Mini({ x, y, s = 1, skin, hair, top }: { x: number; y: number; s?: number; skin: number; hair: string; top: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-30 60Q-28 26 0 26Q28 26 30 60Z" fill={top} />
      <circle r="20" fill={SKIN[skin]} />
      <path d="M-20 2Q-22-21 0-21Q22-21 20 2Q14-10 0-10Q-14-10-20 2Z" fill={hair} />
    </g>
  );
}

function Note({ x, y, r, fill = ink }: { x: number; y: number; r: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`} fill={fill}>
      <ellipse rx="8" ry="6" />
      <rect x="5" y="-30" width="3.5" height="30" />
      <path d="M8.5-30q13 3 11 16q-3-8-11-8Z" />
    </g>
  );
}

const CROWD: [number, number, number, number][] = [
  [26, 58, 0.8, 0], [70, 50, 0.8, 3], [114, 58, 0.8, 1], [158, 50, 0.8, 4],
  [48, 108, 1, 2], [100, 100, 1, 4], [152, 108, 1, 0],
  [20, 166, 1.25, 3], [86, 170, 1.25, 1], [152, 166, 1.25, 2],
];
const CROWD_HAIR = [ink, "#6B4526", "#B8622C", "#E0B04A"];
const CROWD_TOP = [C.cobalt, C.must, C.teal, C.paper, C.night];
const QUEUE: [number, string, number][] = [[24, C.must, 1], [60, C.rose, 3], [96, C.cobalt, 0]];
const SHELLS: [number, number, string][] = [[54, 152, C.rose], [98, 142, C.must]];
const PEPPERONI: [number, number][] = [[76, 92], [68, 128], [98, 148], [130, 128], [96, 112]];
const CUPS: [number, number][] = [[72, 52], [100, 52], [128, 52], [86, 76], [114, 76], [100, 100]];
const CHIPS: [number, number, number][] = [[70, 112, -20], [96, 104, 10], [124, 110, 30], [108, 118, -8], [84, 120, 24]];
const MEMO = [8, 16, 10, 22, 14, 24, 9, 18, 12];

const hey = (y: number) => (
  <>
    <rect x="84" y={y} width="50" height="28" rx="14" fill={C.cobalt} />
    <text x="109" y={y + 19} {...txt(14)}>hey.</text>
  </>
);

const SCENES: Record<SceneKey, { tone: Tone; draw: (v?: string) => ReactNode }> = {
  door: {
    tone: "sand",
    draw: (v) => (
      <>
        <rect x="52" y="30" width="96" height="162" rx="6" fill={v === "bed" ? C.sand : C.brick} />
        <rect x="64" y="44" width="72" height="54" rx="4" fill={ink} opacity=".18" />
        <rect x="64" y="108" width="72" height="70" rx="4" fill={ink} opacity=".18" />
        <circle cx="136" cy="114" r="6" fill={C.must} />
        <rect x="34" y="192" width="132" height="12" rx="4" fill={ink} opacity=".35" />
        {v === "mistletoe" && (
          <g transform="translate(100 4) scale(1.7) translate(-100 -22)">
            <path d="M100 30V-30" stroke={ink} strokeWidth="2" />
            <path d="M100 30Q82 22 78 36Q92 40 100 30ZM100 30Q118 22 122 36Q108 40 100 30Z" fill="#4F8A3A" />
            <circle cx="96" cy="34" r="4" fill={C.paper} /><circle cx="104" cy="34" r="4" fill={C.paper} /><circle cx="100" cy="38" r="4" fill={C.paper} />
            <path d="M93 27l7 4 7-4" stroke={C.rose} strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
        )}
        {v === "carols" && (
          <>
            <Note x={34} y={24} r={-12} fill={C.paper} />
            <Note x={158} y={6} r={10} fill={C.paper} />
            <Note x={166} y={78} r={-6} fill={C.paper} />
            <circle cx="136" cy="114" r="6" fill={C.must} /><circle cx="136" cy="114" r="14" fill={C.must} opacity=".2" />
          </>
        )}
        {v === "bed" && (
          <>
            <text x="160" y="58" {...txt(24)}>z</text>
            <text x="178" y="36" {...txt(16)}>z</text>
          </>
        )}
      </>
    ),
  },
  bowls: {
    tone: "teal",
    draw: (v) => (
      <>
        <rect x="0" y="154" width="200" height="66" fill={ink} opacity=".22" />
        {v === "chips" ? (
          <>
            <path d="M40 120Q44 178 100 178Q156 178 160 120Z" fill={C.paper} />
            <ellipse cx="100" cy="120" rx="60" ry="14" fill={C.sand} />
            {CHIPS.map(([x, y, r], i) => (
              <ellipse key={i} cx={x} cy={y} rx="15" ry="9" fill={C.must} transform={`rotate(${r} ${x} ${y})`} />
            ))}
          </>
        ) : (
          [0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${10 + i * 47} ${i % 2 ? 8 : 0})`}>
              <path d="M0 128Q2 160 20 160Q38 160 40 128Z" fill={C.paper} />
              <ellipse cx="20" cy="128" rx="20" ry="6.5" fill={C.sand} />
              <ellipse cx="20" cy="128" rx="14" ry="4" fill={i === 3 ? C.must : "#D9B77E"} />
            </g>
          ))
        )}
      </>
    ),
  },
  fern: {
    tone: "sand",
    draw: (v) => (
      <>
        {[-72, -48, -24, 0, 24, 48, 72].map((a, i) => (
          <ellipse key={a} cx="100" cy="88" rx="11" ry="56" fill={i % 2 ? C.moss : "#4F7A3A"} transform={`rotate(${a} 100 150)`} />
        ))}
        <path d="M70 152H130L122 198H78Z" fill={C.tang} />
        <rect x="64" y="142" width="72" height="16" rx="5" fill={C.brick} />
        {v === "gin" && (
          <g transform="rotate(40 150 66)">
            <path d="M132 36H168L163 92H137Z" fill={C.paper} opacity=".75" />
            <path d="M134 58H166L163 92H137Z" fill={C.sky} />
          </g>
        )}
      </>
    ),
  },
  bottles: {
    tone: "mint",
    draw: () => (
      <>
        <rect x="0" y="188" width="200" height="32" fill={ink} opacity=".22" />
        <g fill="#3F6B45"><rect x="42" y="94" width="42" height="96" rx="9" /><rect x="55" y="50" width="16" height="52" rx="5" /></g>
        <rect x="42" y="126" width="42" height="34" fill={C.paper} />
        <circle cx="82" cy="122" r="11" fill={C.must} />
        <g fill={ink}><rect x="114" y="86" width="46" height="104" rx="10" /><rect x="129" y="40" width="16" height="54" rx="5" /></g>
        <rect x="126" y="34" width="22" height="24" rx="5" fill={C.brick} />
        <rect x="120" y="122" width="34" height="42" rx="3" fill="#D9B45A" />
        <circle cx="137" cy="143" r="9" fill={C.brick} />
      </>
    ),
  },
  sock: {
    tone: "sky",
    draw: () => (
      <>
        <path d="M62 16H114V118Q114 136 132 142L164 152Q186 160 182 180Q178 196 158 196H92Q62 196 62 164Z" fill={C.rose} />
        <rect x="62" y="32" width="52" height="11" fill={C.paper} />
        <rect x="62" y="52" width="52" height="11" fill={C.paper} />
        <circle cx="165" cy="173" r="13" fill={SKIN[1]} />
        <path d="M158 167q7-5 12 0" stroke={ink} strokeWidth="2.5" fill="none" opacity=".4" />
      </>
    ),
  },
  cheese: {
    tone: "teal",
    draw: () => (
      <>
        <ellipse cx="100" cy="176" rx="90" ry="22" fill={C.wood} />
        <path d="M36 168L146 112L160 168Z" fill={C.must} />
        <path d="M146 112L160 168L176 158L160 108Z" fill="#D69A2A" />
        <g fill="#D69A2A"><circle cx="96" cy="152" r="8" /><circle cx="126" cy="142" r="6" /><circle cx="68" cy="160" r="4.5" /></g>
        <g fill={C.plum}><circle cx="42" cy="142" r="9" /><circle cx="54" cy="130" r="9" /><circle cx="30" cy="128" r="9" /><circle cx="44" cy="118" r="9" /></g>
      </>
    ),
  },
  phone: {
    tone: "night",
    draw: (v) => (
      <>
        <rect x="50" y="16" width="100" height="188" rx="18" fill={C.paper} />
        <rect x="58" y="26" width="84" height="168" rx="11" fill={ink} />
        {v === "hey" && (
          <>
            {hey(112)}
            <rect x="66" y="160" width="68" height="18" rx="9" fill="#fff" opacity=".14" />
          </>
        )}
        {v === "dots" && (
          <>
            {hey(60)}
            <rect x="66" y="102" width="54" height="28" rx="14" fill="#fff" opacity=".2" />
            {[81, 93, 105].map((x) => <circle key={x} cx={x} cy="116" r="4" fill={C.paper} />)}
          </>
        )}
        {v === "reply" && (
          <>
            {hey(60)}
            <rect x="64" y="102" width="74" height="28" rx="14" fill="#fff" opacity=".2" />
            <text x="101" y="120.5" {...txt(11.5)}>who is this</text>
          </>
        )}
        {v === "well" && (
          <>
            {hey(50)}
            <circle cx="88" cy="80" r="9" fill={C.must} />
            <text x="88" y="84" {...txt(9, ink)}>+1</text>
            <rect x="62" y="102" width="78" height="42" rx="14" fill="#fff" opacity=".2" />
            <text x="101" y="119" {...txt(10.5)}>oh. hey.</text>
            <text x="101" y="134" {...txt(10.5)}>hope ur well</text>
          </>
        )}
        {v === "surge" && (
          <>
            <text x="100" y="108" {...txt(34, C.must)}>3.4×</text>
            <rect x="68" y="124" width="64" height="24" rx="12" fill={C.rose} />
            <text x="100" y="140.5" {...txt(11, ink)}>SURGE</text>
          </>
        )}
        {v === "memo" && (
          <>
            <rect x="64" y="90" width="72" height="38" rx="19" fill={C.cobalt} />
            {MEMO.map((h, i) => <rect key={i} x={74 + i * 6} y={109 - h / 2} width="3.2" height={h} rx="1.6" fill={C.paper} />)}
            <text x="100" y="150" {...txt(12)} opacity=".75">4:07</text>
          </>
        )}
        {v === "camera" && (
          <>
            <rect x="58" y="26" width="84" height="126" rx="11" fill={C.sky} />
            <Mini x={78} y={104} s={0.62} skin={3} hair={ink} top={C.rose} />
            <Mini x={100} y={98} s={0.62} skin={0} hair="#B8622C" top={C.must} />
            <Mini x={122} y={104} s={0.62} skin={2} hair="#4A3222" top={C.teal} />
            <circle cx="100" cy="173" r="14" fill={C.paper} />
            <circle cx="100" cy="173" r="10" fill="none" stroke={ink} strokeWidth="2" />
          </>
        )}
        {v?.startsWith("x") && (
          <>
            <text x="100" y="108" {...txt(34, C.must)}>{v.slice(1)}×</text>
            <rect x="68" y="124" width="64" height="24" rx="12" fill={v === "x1.2" ? C.teal : C.tang} />
            <text x="100" y="140.5" {...txt(11, ink)}>{v === "x1.2" ? "FINE" : "🔥 HOT"}</text>
          </>
        )}
        {v === "mum" && (
          <>
            <circle cx="100" cy="92" r="22" fill={C.rose} />
            <text x="100" y="100" {...txt(20, C.paper)}>M</text>
            <text x="100" y="140" {...txt(16)}>Mum</text>
            <circle cx="80" cy="170" r="9" fill={C.mint} /><circle cx="120" cy="170" r="9" fill={C.rose} />
          </>
        )}
        {v === "bus" && (
          <>
            <rect x="66" y="70" width="68" height="50" rx="8" fill={C.must} />
            <rect x="72" y="78" width="56" height="18" rx="3" fill={C.sky} />
            <circle cx="80" cy="122" r="6" fill={C.paper} /><circle cx="120" cy="122" r="6" fill={C.paper} />
            <text x="100" y="158" {...txt(16)}>9 min</text>
          </>
        )}
        {v === "low" && (
          <>
            <rect x="72" y="88" width="50" height="26" rx="5" fill="none" stroke={C.paper} strokeWidth="4" />
            <rect x="124" y="96" width="6" height="10" rx="2" fill={C.paper} />
            <rect x="77" y="93" width="5" height="16" rx="1.5" fill={C.rose} />
            <text x="100" y="142" {...txt(14, C.rose)}>4%</text>
          </>
        )}
        {v === "clive" && (
          <>
            <path d="M68 116Q70 96 84 94H118Q130 96 134 116Z" fill={C.cobalt} />
            <rect x="64" y="112" width="74" height="16" rx="6" fill={C.cobalt} />
            <circle cx="80" cy="130" r="6" fill={C.paper} /><circle cx="122" cy="130" r="6" fill={C.paper} />
            <text x="100" y="158" {...txt(12)}>Clive is here</text>
          </>
        )}
        {v === "blank" && (
          <>
            <text x="100" y="86" {...txt(26)}>…</text>
            <rect x="72" y="104" width="56" height="8" rx="4" fill="#fff" opacity=".18" />
            <rect x="80" y="120" width="40" height="8" rx="4" fill="#fff" opacity=".12" />
          </>
        )}
      </>
    ),
  },
  crowd: {
    tone: "rose",
    draw: () => (
      <>
        {CROWD.map(([x, y, s, k], i) => (
          <Mini key={i} x={x} y={y} s={s} skin={k} hair={CROWD_HAIR[i % 4]} top={CROWD_TOP[i % 5]} />
        ))}
      </>
    ),
  },
  speaker: {
    tone: "tang",
    draw: () => (
      <>
        <rect x="54" y="36" width="92" height="162" rx="14" fill={ink} />
        <circle cx="100" cy="80" r="20" fill="#463F55" /><circle cx="100" cy="80" r="8" fill={C.paper} />
        <circle cx="100" cy="146" r="34" fill="#463F55" /><circle cx="100" cy="146" r="13" fill={C.paper} />
        <Note x={24} y={88} r={-12} /><Note x={170} y={66} r={10} /><Note x={172} y={156} r={-6} />
      </>
    ),
  },
  queue: {
    tone: "teal",
    draw: () => (
      <>
        <rect x="124" y="34" width="62" height="160" rx="5" fill={C.paper} />
        <circle cx="136" cy="118" r="5" fill={ink} />
        <rect x="139" y="52" width="32" height="20" rx="4" fill={ink} />
        <text x="155" y="66.5" {...txt(11)}>WC</text>
        <rect x="124" y="190" width="62" height="6" fill={C.must} />
        {QUEUE.map(([x, c, k]) => (
          <g key={x}>
            <rect x={x - 16} y="132" width="32" height="64" rx="13" fill={c} />
            <circle cx={x} cy="114" r="15" fill={SKIN[k]} />
          </g>
        ))}
      </>
    ),
  },
  fridge: {
    tone: "sky",
    draw: (v) => (
      <>
        <rect x="52" y="20" width="96" height="180" rx="12" fill={C.paper} />
        <rect x="52" y="82" width="96" height="5" fill={ink} opacity=".25" />
        <rect x="64" y="42" width="7" height="28" rx="3.5" fill={ink} opacity=".5" />
        <rect x="64" y="98" width="7" height="44" rx="3.5" fill={ink} opacity=".5" />
        <rect x="100" y="36" width="16" height="16" rx="3" fill={C.rose} />
        <circle cx="130" cy="58" r="7" fill={C.must} />
        <rect x="94" y="60" width="18" height="12" rx="2" fill={C.teal} />
        {v === "keys" && (
          <>
            <circle cx="118" cy="150" r="13" fill="none" stroke={C.must} strokeWidth="5" />
            <path d="M126 160L150 184M140 174L146 168M146 180L152 174" stroke={C.must} strokeWidth="5" strokeLinecap="round" />
          </>
        )}
        {(v === "lunch" || v === "sprouts") && (
          <>
            <rect x="84" y="140" width="96" height="48" rx="8" fill={v === "sprouts" ? C.moss : C.teal} />
            <rect x="80" y="134" width="104" height="13" rx="5" fill={v === "sprouts" ? "#4F6E36" : "#1F7C71"} />
            <rect x="94" y="155" width="76" height="23" rx="3" fill={C.paper} />
            <text x="132" y="171" {...txt(v === "sprouts" ? 15 : 11, v === "sprouts" ? C.brick : ink)}>{v === "sprouts" ? "NO." : "MONDAY"}</text>
          </>
        )}
        {v === "magnets" && (
          <>
            {"BIG MOOD".split("").map((ch, i) =>
              ch === " " ? null : (
                <g key={i} transform={`rotate(${(i % 3) * 7 - 7} ${66 + (i % 4) * 20} ${108 + Math.floor(i / 4) * 26})`}>
                  <rect x={57 + (i % 4) * 20} y={98 + Math.floor(i / 4) * 26} width="18" height="20" rx="3" fill={[C.rose, C.cobalt, C.must, C.teal][i % 4]} />
                  <text x={66 + (i % 4) * 20} y={114 + Math.floor(i / 4) * 26} {...txt(14, i % 4 === 2 ? ink : C.paper)}>{ch}</text>
                </g>
              ),
            )}
          </>
        )}
      </>
    ),
  },
  punch: {
    tone: "night",
    draw: () => (
      <>
        <rect x="82" y="176" width="36" height="18" rx="5" fill={C.paper} />
        <path d="M26 104Q30 184 100 184Q170 184 174 104Z" fill={C.paper} />
        <ellipse cx="100" cy="104" rx="74" ry="18" fill={C.rose} />
        <path d="M132 100L166 32" stroke={C.sand} strokeWidth="8" strokeLinecap="round" />
        <g fill={C.moss}><ellipse cx="80" cy="108" rx="9" ry="7" /><circle cx="80" cy="98" r="7" /><circle cx="74" cy="92" r="3" /><circle cx="86" cy="92" r="3" /></g>
      </>
    ),
  },
  moon: {
    tone: "night",
    draw: () => (
      <>
        <circle cx="148" cy="52" r="27" fill={C.paper} />
        <circle cx="140" cy="46" r="5" fill={ink} opacity=".1" /><circle cx="156" cy="62" r="7" fill={ink} opacity=".1" />
        <g fill={ink}>
          <circle cx="58" cy="100" r="21" /><path d="M24 180Q26 124 58 124Q90 124 92 180Z" />
          <circle cx="112" cy="108" r="18" /><path d="M82 180Q84 130 112 130Q140 130 142 180Z" />
        </g>
        <circle cx="86" cy="118" r="4" fill={C.tang} />
        <rect x="0" y="142" width="200" height="9" fill={C.paper} />
        {[14, 48, 82, 116, 150, 184].map((x) => <rect key={x} x={x} y="151" width="6" height="69" fill={C.paper} />)}
      </>
    ),
  },
  duo: {
    tone: "sand",
    draw: () => (
      <>
        <Mini x={54} y={92} s={1.5} skin={2} hair={ink} top={C.rose} />
        <Mini x={146} y={92} s={1.5} skin={4} hair="#3B2A20" top={C.cobalt} />
        <g fill={ink}><circle cx="66" cy="100" r="4" /><circle cx="134" cy="100" r="4" /></g>
        <g {...line}><path d="M56 86L74 92" /><path d="M144 86L126 92" /><path d="M60 114H74" /><path d="M126 114H140" /></g>
        <path d="M70 180Q72 208 100 208Q128 208 130 180Z" fill={C.paper} />
        <ellipse cx="100" cy="180" rx="30" ry="8" fill={C.must} />
      </>
    ),
  },
  plates: {
    tone: "teal",
    draw: (v) => (
      <>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <ellipse key={i} cx="100" cy={180 - i * 17} rx="66" ry="15" fill={i % 2 ? C.sky : C.paper} stroke={ink} strokeOpacity=".16" strokeWidth="2" />
        ))}
        {v === "eggs" ? (
          <path d="M66 94q-4-16 14-16q4-12 20-8q14-8 22 4q18-2 14 16q-6 10-34 10q-30 2-36-6Z" fill={C.must} stroke="#E0A52E" strokeWidth="3" />
        ) : (
          <path d="M100 70V30M90 30V46Q90 56 100 56Q110 56 110 46V30" stroke={C.paper} strokeWidth="5" fill="none" strokeLinecap="round" />
        )}
      </>
    ),
  },
  mic: {
    tone: "rose",
    draw: () => (
      <>
        <path d="M120 180Q150 216 176 182Q190 162 170 152" stroke={ink} strokeWidth="5" fill="none" strokeLinecap="round" />
        <rect x="163" y="138" width="13" height="18" rx="3" fill={C.paper} />
        <g transform="rotate(-28 100 110)">
          <rect x="87" y="92" width="26" height="100" rx="11" fill={ink} />
          <circle cx="100" cy="70" r="32" fill={C.paper} />
          <path d="M70 62H130M70 78H130M90 40V100M110 40V100" stroke={ink} strokeOpacity=".22" strokeWidth="2.5" />
          <rect x="83" y="98" width="34" height="13" rx="5" fill={C.must} />
        </g>
      </>
    ),
  },
  pizza: {
    tone: "brick",
    draw: () => (
      <>
        <rect x="26" y="40" width="148" height="148" rx="10" fill={C.sand} />
        <circle cx="100" cy="114" r="60" fill="#D9A04A" />
        <circle cx="100" cy="114" r="51" fill={C.must} />
        <path d="M100 114L42 114M100 114L132 168M100 114L66 164" stroke="#D9A04A" strokeWidth="3" />
        <g fill={C.brick}>{PEPPERONI.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="8" />)}</g>
        <path d="M100 114L100 50A64 64 0 0 1 155 82Z" fill={C.sand} />
      </>
    ),
  },
  cups: {
    tone: "teal",
    draw: () => (
      <>
        <rect x="34" y="14" width="132" height="196" rx="6" fill={C.wood} />
        <rect x="46" y="26" width="108" height="92" rx="4" fill={ink} opacity=".16" />
        <rect x="46" y="128" width="108" height="72" rx="4" fill={ink} opacity=".16" />
        <circle cx="154" cy="124" r="6" fill={C.must} />
        {CUPS.map(([x, y]) => (
          <g key={`${x}-${y}`}><circle cx={x} cy={y} r="13" fill={C.rose} /><circle cx={x} cy={y} r="8.5" fill={C.paper} /></g>
        ))}
        <circle cx="78" cy="164" r="8" fill={C.paper} />
      </>
    ),
  },
  rug: {
    tone: "moss",
    draw: () => (
      <>
        <rect x="16" y="92" width="168" height="104" rx="10" fill={C.paper} />
        <rect x="28" y="104" width="144" height="80" rx="5" fill="none" stroke={C.sand} strokeWidth="4" />
        <path d="M78 130q16-14 30-2q18 6 8 24q-8 16-28 8q-22-8-10-30Z" fill={C.brick} />
        <circle cx="130" cy="168" r="5" fill={C.brick} /><circle cx="64" cy="162" r="3.5" fill={C.brick} />
        <rect x="128" y="96" width="8" height="12" fill={ink} /><rect x="170" y="96" width="8" height="12" fill={ink} />
        <rect x="120" y="48" width="66" height="52" rx="14" fill={C.cobalt} />
      </>
    ),
  },
  shots: {
    tone: "tang",
    draw: () => (
      <>
        <rect x="14" y="152" width="172" height="18" rx="7" fill={C.wood} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(${28 + i * 39} 0)`}>
            <path d="M0 96H28L24 152H4Z" fill={C.paper} opacity=".85" />
            <path d="M1.9 122H26.1L24 152H4Z" fill={C.brick} />
          </g>
        ))}
        <g transform="rotate(-18 130 62)">
          <path d="M152 62a22 22 0 0 1-44 0Z" fill={C.moss} />
          <path d="M147 62a17 17 0 0 1-34 0Z" fill="#C4DE86" />
        </g>
      </>
    ),
  },
  mirror: {
    tone: "plum",
    draw: () => (
      <>
        <rect x="44" y="18" width="112" height="134" rx="10" fill={C.paper} />
        <rect x="52" y="26" width="96" height="118" rx="5" fill={C.sky} />
        <path d="M60 144Q62 118 100 118Q138 118 140 144Z" fill={C.tang} />
        <circle cx="100" cy="88" r="28" fill={SKIN[2]} />
        <path d="M72 88Q70 58 100 58Q130 58 128 88Q120 72 100 72Q80 72 72 88Z" fill={ink} />
        <g fill={ink}><circle cx="90" cy="90" r="3.2" /><circle cx="110" cy="90" r="3.2" /></g>
        <path d="M92 103H108" {...line} strokeWidth="3" />
        <path d="M60 60L76 36M60 80L90 36" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".6" />
        <rect x="94" y="158" width="12" height="20" rx="4" fill={C.sand} />
        <rect x="34" y="172" width="132" height="32" rx="10" fill={C.paper} />
      </>
    ),
  },
  cat: {
    tone: "must",
    draw: (v) =>
      v === "fox" ? (
        <>
          <path d="M140 200Q196 196 178 132Q170 160 150 170Z" fill="#D9642B" />
          <path d="M178 132Q186 150 176 162Q170 150 178 132Z" fill={C.paper} />
          <path d="M56 206Q52 128 100 124Q148 128 144 206Z" fill="#D9642B" />
          <path d="M80 206Q82 150 100 146Q118 150 120 206Z" fill={C.paper} />
          <path d="M62 84L60 34L96 62ZM138 84L140 34L104 62Z" fill="#D9642B" />
          <path d="M66 74L66 46L86 62ZM134 74L134 46L114 62Z" fill={ink} opacity=".6" />
          <path d="M58 82Q62 52 100 52Q138 52 142 82L100 132Z" fill="#E8773A" />
          <path d="M64 92Q82 104 100 132Q118 104 136 92Q120 98 100 98Q80 98 64 92Z" fill={C.paper} />
          <ellipse cx="84" cy="84" rx="5" ry="6" fill={ink} /><ellipse cx="116" cy="84" rx="5" ry="6" fill={ink} />
          <circle cx="100" cy="128" r="6" fill={ink} />
          <path d="M112 150q16-8 26 2q-12 2-14 12Z" fill="#C98B5E" />
        </>
      ) : (
      <>
        <path d="M142 196Q186 190 172 140" stroke={ink} strokeWidth="13" fill="none" strokeLinecap="round" />
        <path d="M52 206Q48 122 100 118Q152 122 148 206Z" fill={ink} />
        <path d="M66 80L68 36L98 60ZM134 80L132 36L102 60Z" fill={ink} />
        <circle cx="100" cy="90" r="38" fill={ink} />
        <ellipse cx="84" cy="88" rx="7" ry="9" fill={C.must} /><ellipse cx="116" cy="88" rx="7" ry="9" fill={C.must} />
        <rect x="82.5" y="80" width="3" height="16" rx="1.5" fill={ink} /><rect x="114.5" y="80" width="3" height="16" rx="1.5" fill={ink} />
        <path d="M95 102h10l-5 6Z" fill={C.rose} />
      </>
      ),
  },
  brain: {
    tone: "tang",
    draw: (v) => {
      const body = <path d="M30 220Q34 164 100 164Q166 164 170 220Z" fill={ink} />;
      const skull = (
        <>
          <circle cx="100" cy="100" r="62" fill={ink} />
          <path
            d="M97 100a6 6 0 0 1 12 0a12 12 0 0 1-24 0a18 18 0 0 1 36 0a24 24 0 0 1-48 0a30 30 0 0 1 60 0a36 36 0 0 1-72 0"
            stroke={C.paper} strokeWidth="5" fill="none" strokeLinecap="round"
          />
        </>
      );
      const head = (
        <>
          {body}
          {skull}
        </>
      );
      const words: Record<string, string> = { nom: "nom nom", "2014": "2014", haha: "HA HA", ahem: "ahem", ha: "ha.", take: "!!" };
      return (
        <>
          {v === "tilt" ? (
            <>
              {body}
              <g transform="translate(-14 10)">{skull}</g>
              <path d="M44 14q10-10 20 0t20 0M104 4q10-10 20 0t20 0" stroke={C.paper} strokeWidth="4" fill="none" strokeLinecap="round" opacity=".75" />
            </>
          ) : (
            head
          )}
          {v === "shades" && (
            <>
              <path d="M40 92H160" stroke={C.must} strokeWidth="6" strokeLinecap="round" />
              <path d="M46 92h44v10a22 22 0 0 1-44 0ZM110 92h44v10a22 22 0 0 1-44 0Z" fill={C.must} />
            </>
          )}
          {v && v !== "tilt" && v !== "shades" && (
            <g>
              <circle cx="140" cy="40" r="5" fill={C.paper} />
              <circle cx="146" cy="24" r="8" fill={C.paper} />
              <ellipse cx="134" cy="-6" rx="44" ry="25" fill={C.paper} />
              {words[v] && <text x="134" y="0" {...txt(words[v].length > 5 ? 17 : 20, ink)}>{words[v]}</text>}
              {v === "rec" && (
                <>
                  <circle cx="112" cy="-6" r="8" fill={C.rose} />
                  <text x="144" y="0" {...txt(18, ink)}>REC</text>
                </>
              )}
              {v === "flip" && (
                <path d="M110 4a24 16 0 1 1 30 -2M140 2l-2-12M140 2l-12 0" stroke={ink} strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              )}
              {v === "keys" && (
                <>
                  <circle cx="114" cy="-6" r="10" fill="none" stroke={C.must} strokeWidth="5" />
                  <path d="M124 -6H156M146 -6V4M154 -6V2" stroke={C.must} strokeWidth="5" strokeLinecap="round" />
                </>
              )}
            </g>
          )}
        </>
      );
    },
  },
  can: {
    tone: "sky",
    draw: () => (
      <>
        <rect x="64" y="38" width="72" height="158" rx="14" fill={C.tang} />
        <ellipse cx="100" cy="42" rx="34" ry="8" fill={C.paper} />
        <ellipse cx="100" cy="42" rx="12" ry="3" fill={ink} opacity=".5" />
        <circle cx="100" cy="114" r="26" fill={C.must} />
        <path d="M100 88q14-12 22-4q-6 12-22 4Z" fill={C.moss} />
        <rect x="64" y="160" width="72" height="12" fill={C.paper} opacity=".8" />
      </>
    ),
  },
  couch: {
    tone: "sand",
    draw: () => (
      <>
        <rect x="36" y="186" width="10" height="14" fill={ink} /><rect x="154" y="186" width="10" height="14" fill={ink} />
        <rect x="28" y="84" width="144" height="84" rx="18" fill={C.cobalt} />
        <rect x="62" y="102" width="40" height="34" rx="8" fill={C.must} transform="rotate(-8 82 119)" />
        <rect x="40" y="136" width="120" height="46" rx="10" fill="#5B7BDA" />
        <rect x="12" y="118" width="36" height="70" rx="14" fill="#35509F" /><rect x="152" y="118" width="36" height="70" rx="14" fill="#35509F" />
      </>
    ),
  },
  sunrise: {
    tone: "plum",
    draw: () => (
      <>
        <rect x="36" y="26" width="128" height="150" rx="6" fill={C.sky} />
        <path d="M52 176a48 48 0 0 1 96 0Z" fill={C.must} />
        <path d="M100 26V176M36 96H164" stroke={C.paper} strokeWidth="6" />
        <rect x="36" y="26" width="128" height="150" rx="6" fill="none" stroke={C.paper} strokeWidth="8" />
        <rect x="24" y="174" width="152" height="14" rx="5" fill={C.paper} />
        <path d="M118 170q4-17 18-13l10-4l-6 9q0 13-22 8Z" fill={ink} />
      </>
    ),
  },
  toaster: {
    tone: "teal",
    draw: (v) => (
      <>
        <path d="M66 110V62Q58 44 78 42H122Q142 44 134 62V110Z" fill="#D9A866" />
        <path d="M76 110V66Q76 54 88 54H112Q124 54 124 66V110Z" fill="#F0CF9A" />
        <rect x="48" y="188" width="14" height="9" fill={ink} /><rect x="138" y="188" width="14" height="9" fill={ink} />
        <rect x="34" y="96" width="132" height="94" rx="18" fill={C.paper} />
        <rect x="58" y="92" width="84" height="10" rx="5" fill={ink} />
        <rect x="164" y="118" width="12" height="24" rx="5" fill={ink} />
        <circle cx="62" cy="162" r="8" fill={C.rose} />
        {v === "smoke" && (
          <g fill="#fff" opacity=".7">
            <circle cx="92" cy="20" r="18" /><circle cx="114" cy="6" r="22" /><circle cx="84" cy="-12" r="16" />
            <circle cx="120" cy="-28" r="14" /><circle cx="100" cy="36" r="12" />
          </g>
        )}
      </>
    ),
  },
  glass: {
    tone: "teal",
    draw: (v) => (
      <>
        {v === "coffee" ? (
          <>
            <path d="M84 52q-10-14 0-28M104 52q-10-14 0-28M124 52q-10-14 0-28" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" opacity=".6" />
            <path d="M140 92h12a22 22 0 0 1 0 44h-12" stroke={C.paper} strokeWidth="12" fill="none" />
            <path d="M50 70H146V164Q146 186 124 186H72Q50 186 50 164Z" fill={C.paper} />
            <ellipse cx="98" cy="72" rx="46" ry="9" fill="#6B4127" />
            <rect x="40" y="186" width="116" height="8" rx="4" fill={ink} opacity=".3" />
          </>
        ) : (
          <>
        {v === "coaster" && <rect x="36" y="182" width="128" height="14" rx="5" fill={C.wood} />}
        <path d="M58 44H142L130 186H70Z" fill={C.paper} opacity=".45" />
        {v === "hybrid" ? (
          <>
            <path d="M62 92H138L134 138H66Z" fill={C.must} />
            <path d="M66 138H134L130 186H70Z" fill={C.brick} />
          </>
        ) : (
          <path d="M62 92H138L130 186H70Z" fill={v === "water" ? C.sky : C.must} />
        )}
        <rect x="80" y="100" width="22" height="22" rx="4" fill="#fff" opacity=".55" transform="rotate(14 91 111)" />
        <rect x="106" y="112" width="20" height="20" rx="4" fill="#fff" opacity=".55" transform="rotate(-18 116 122)" />
          </>
        )}
      </>
    ),
  },
  coats: {
    tone: "sand",
    draw: () => (
      <>
        <rect x="14" y="150" width="172" height="46" rx="10" fill={C.paper} />
        <rect x="14" y="186" width="172" height="14" rx="4" fill={ink} opacity=".3" />
        <ellipse cx="100" cy="144" rx="76" ry="26" fill={C.cobalt} />
        <ellipse cx="70" cy="128" rx="44" ry="22" fill={C.rose} />
        <ellipse cx="128" cy="122" rx="44" ry="22" fill={C.teal} />
        <ellipse cx="98" cy="106" rx="38" ry="18" fill={C.plum} />
        <path d="M158 132q22 14 14 42" stroke={C.teal} strokeWidth="15" fill="none" strokeLinecap="round" />
        <circle cx="100" cy="82" r="18" fill={SKIN[1]} />
        <path d="M82 80q0-19 18-19q18 0 18 19q-8-8-18-8q-10 0-18 8Z" fill={ink} />
        <path d="M90 86h7M103 86h7" {...line} strokeWidth="2.5" />
        <text x="134" y="60" {...txt(22, ink)}>z</text>
        <text x="150" y="40" {...txt(15, ink)}>z</text>
      </>
    ),
  },
  tree: {
    tone: "brick",
    draw: (v) => (
      <>
        <rect x="90" y="168" width="20" height="26" fill={C.wood} />
        <path d="M100 40L148 112H52Z" fill={C.moss} />
        <path d="M100 74L158 152H42Z" fill={C.moss} />
        <path d="M100 74L158 152H42Z" fill={ink} opacity=".12" />
        <path d="M100 110L166 180H34Z" fill={C.moss} />
        <path d="M100 26l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1Z" fill={C.must} />
        {[[86, 96, C.rose], [116, 132, C.sky], [78, 150, C.must], [124, 166, C.rose], [98, 140, C.paper]].map(([x, y, c], i) => (
          <circle key={i} cx={x as number} cy={y as number} r="6" fill={c as string} />
        ))}
        {v === "gifts" && (
          <>
            <rect x="34" y="176" width="40" height="26" rx="3" fill={C.cobalt} /><rect x="51" y="176" width="6" height="26" fill={C.must} />
            <rect x="128" y="182" width="36" height="20" rx="3" fill={C.rose} /><rect x="143" y="182" width="6" height="20" fill={C.paper} />
          </>
        )}
      </>
    ),
  },
  dog: {
    tone: "sand",
    draw: (v) => (
      <>
        <path d="M140 196Q176 186 168 150" stroke="#8A5A3A" strokeWidth="12" fill="none" strokeLinecap="round" />
        <path d="M56 210Q50 130 100 126Q150 130 144 210Z" fill="#B07A4A" />
        <path d="M84 210Q84 154 100 150Q116 154 116 210Z" fill={C.paper} />
        <circle cx="100" cy="94" r="36" fill="#B07A4A" />
        <path d="M68 70Q48 74 52 116Q62 122 72 104Z" fill="#6B4526" />
        <path d="M132 70Q152 74 148 116Q138 122 128 104Z" fill="#6B4526" />
        <ellipse cx="100" cy="110" rx="18" ry="13" fill={C.paper} />
        <ellipse cx="100" cy="102" rx="7" ry="5" fill={ink} />
        <path d="M100 107V114M92 116Q100 121 108 116" stroke={ink} strokeWidth="3" fill="none" strokeLinecap="round" />
        {v === "divine" ? (
          <>
            <circle cx="86" cy="86" r="6.5" fill={C.must} /><circle cx="114" cy="86" r="6.5" fill={C.must} />
            <circle cx="86" cy="86" r="2.4" fill="#fff" /><circle cx="114" cy="86" r="2.4" fill="#fff" />
          </>
        ) : (
          <>
            <circle cx="86" cy="86" r="4.5" fill={ink} /><circle cx="114" cy="86" r="4.5" fill={ink} />
          </>
        )}
      </>
    ),
  },
  cracker: {
    tone: "moss",
    draw: () => (
      <>
        <path d="M60 52L72 24L86 46L100 18L114 46L128 24L140 52Z" fill={C.must} />
        <path d="M58 110L22 92V152L58 134Z" fill={C.brick} />
        <path d="M142 110L178 92V152L142 134Z" fill={C.brick} />
        <rect x="56" y="104" width="88" height="36" rx="6" fill={C.rose} />
        {[72, 92, 112, 132].map((x) => <rect key={x} x={x - 3} y="104" width="6" height="36" fill={C.paper} opacity=".8" />)}
        <path d="M144 122L156 118" stroke={ink} strokeWidth="3" />
      </>
    ),
  },
  cake: {
    tone: "rose",
    draw: (v) => (
      <>
        <ellipse cx="100" cy="186" rx="80" ry="14" fill={C.paper} />
        <rect x="40" y="110" width="120" height="72" rx="10" fill={C.paper} />
        <path d="M40 124Q40 108 56 108H144Q160 108 160 124V132Q150 142 140 132Q130 146 118 132Q108 144 96 132Q84 146 74 132Q62 144 52 132Q46 138 40 132Z" fill={C.rose} />
        <rect x="40" y="152" width="120" height="8" fill={C.must} opacity=".7" />
        {[64, 88, 112, 136].map((x) => (
          <g key={x}>
            <rect x={x - 3} y="84" width="6" height="26" rx="2" fill={x % 48 === 16 ? C.sky : C.mint} />
            {v === "lit" && <path d={`M${x} 64q8 10 0 18q-8-8 0-18Z`} fill={C.must} />}
          </g>
        ))}
        <text x="100" y="58" {...txt(30, C.paper)}>30</text>
      </>
    ),
  },
  balloons: {
    tone: "plum",
    draw: () => (
      <>
        {[
          [62, 64, C.rose, -6],
          [104, 38, C.must, 0],
          [144, 72, C.sky, 6],
          [86, 104, C.mint, -3],
        ].map(([x, y, c, r], i) => (
          <g key={i} transform={`rotate(${r} ${x} ${y})`}>
            <path d={`M${x} ${(y as number) + 40}Q${(x as number) - 10} ${(y as number) + 90} ${(x as number) + 4} 220`} stroke={C.paper} strokeWidth="2" fill="none" opacity=".7" />
            <ellipse cx={x as number} cy={y as number} rx="30" ry="38" fill={c as string} />
            <path d={`M${(x as number) - 5} ${(y as number) + 37}h10l-5 7Z`} fill={c as string} />
            <ellipse cx={(x as number) - 10} cy={(y as number) - 14} rx="6" ry="10" fill="#fff" opacity=".35" />
          </g>
        ))}
      </>
    ),
  },
  boxes: {
    tone: "sand",
    draw: () => (
      <>
        {[
          [30, 130, 86, 70],
          [110, 120, 70, 80],
          [56, 62, 80, 68],
        ].map(([x, y, w, h], i) => (
          <g key={i}>
            <rect x={x} y={y} width={w} height={h} fill="#C9A26B" />
            <rect x={x} y={y} width={w} height="10" fill="#B08750" />
            <rect x={(x as number) + (w as number) / 2 - 7} y={y} width="14" height={h} fill="#E3C99A" opacity=".8" />
          </g>
        ))}
        <text x="96" y="104" {...txt(13, C.brick)}>FRAGILE</text>
        <rect x="86" y="186" width="34" height="14" rx="3" fill={C.paper} opacity=".7" />
      </>
    ),
  },
  ring: {
    tone: "plum",
    draw: (v) => (
      <>
        <path d="M44 120H156V178Q156 190 144 190H56Q44 190 44 178Z" fill="#5C2A5A" />
        <path d="M44 120L56 62H144L156 120Z" fill="#7A3A78" />
        <ellipse cx="100" cy="122" rx="40" ry="10" fill="#3E1A3D" />
        {v !== "empty" && (
          <>
            <ellipse cx="100" cy="112" rx="26" ry="20" fill="none" stroke={C.must} strokeWidth="7" />
            <path d="M88 92l12-16 12 16-12 10Z" fill="#DDF3FF" stroke="#fff" strokeWidth="2" />
            <path d="M126 64l4 8 8 4-8 4-4 8-4-8-8-4 8-4Z" fill="#fff" opacity=".85" />
          </>
        )}
      </>
    ),
  },
  countdown: {
    tone: "night",
    draw: (v) =>
      v === "fireworks" ? (
        <>
          {[
            [64, 40, C.rose],
            [140, 20, C.must],
            [110, 96, C.mint],
          ].map(([x, y, c], i) => (
            <g key={i} stroke={c as string} strokeWidth="4" strokeLinecap="round">
              {Array.from({ length: 10 }, (_, k) => {
                const a = (k / 10) * Math.PI * 2;
                return <path key={k} d={`M${(x as number) + Math.cos(a) * 10} ${(y as number) + Math.sin(a) * 10}L${(x as number) + Math.cos(a) * 30} ${(y as number) + Math.sin(a) * 30}`} />;
              })}
            </g>
          ))}
          <path d="M0 186Q100 170 200 186V220H0Z" fill={ink} />
        </>
      ) : (
        <>
          <rect x="26" y="56" width="148" height="104" rx="10" fill={ink} />
          <rect x="34" y="64" width="132" height="88" rx="4" fill="#232847" />
          <text x="100" y="124" {...txt(40, C.must)}>11:59</text>
          <rect x="88" y="160" width="24" height="16" fill={ink} />
          <rect x="66" y="176" width="68" height="8" rx="4" fill={ink} />
          <path d="M40 30l6 12M100 18v14M160 30l-6 12" stroke={C.paper} strokeWidth="4" strokeLinecap="round" opacity=".6" />
        </>
      ),
  },
  card: {
    tone: "teal",
    draw: (v) => (
      <>
        <path d="M100 40L30 60V200L100 186Z" fill="#E8DCC6" />
        <path d="M100 40L170 60V200L100 186Z" fill={C.paper} />
        <text x="135" y="88" {...txt(11, ink)}>{v === "leaving" ? "Good luck" : "Happy"}</text>
        <text x="135" y="104" {...txt(13, C.rose)}>{v === "leaving" ? "JESS!" : "30th!"}</text>
        {[124, 138, 152, 166].map((y, i) => (
          <path key={y} d={`M${114 + (i % 2) * 6} ${y}q8-6 16 0t16 0`} stroke={ink} strokeWidth="2" fill="none" opacity=".45" />
        ))}
        <path d="M48 120q6-14 18-8q8-10 14 2" stroke={ink} strokeWidth="2" fill="none" opacity=".4" />
      </>
    ),
  },
  dark: {
    tone: "night",
    draw: () => (
      <>
        {[
          [40, 200, -20],
          [100, 210, 0],
          [160, 200, 20],
        ].map(([x, y, r], i) => (
          <g key={i} transform={`rotate(${r} ${x} ${y})`}>
            <path d={`M${x} ${y}L${(x as number) - 34} -20H${(x as number) + 34}Z`} fill="#FFF6D6" opacity=".16" />
            <rect x={(x as number) - 7} y={(y as number) - 6} width="14" height="22" rx="3" fill={C.paper} />
          </g>
        ))}
        <circle cx="100" cy="80" r="26" fill={C.paper} />
        <circle cx="92" cy="76" r="4" fill={ink} /><circle cx="108" cy="76" r="4" fill={ink} />
        <ellipse cx="100" cy="90" rx="5" ry="7" fill={ink} />
      </>
    ),
  },
  bath: {
    tone: "sky",
    draw: () => (
      <>
        <path d="M24 108H176V124Q176 172 132 178H68Q24 172 24 124Z" fill={C.paper} />
        <rect x="18" y="100" width="164" height="14" rx="7" fill="#fff" />
        <path d="M44 176l-6 18M156 176l6 18" stroke={C.must} strokeWidth="8" strokeLinecap="round" />
        <path d="M150 100V62q0-14 14-14h6" stroke="#B9C2CC" strokeWidth="8" fill="none" strokeLinecap="round" />
        <g transform="translate(78 78)">
          <ellipse cx="14" cy="22" rx="20" ry="13" fill={C.must} />
          <circle cx="24" cy="6" r="10" fill={C.must} />
          <path d="M33 6l9 3-9 3Z" fill={C.tang} />
          <circle cx="27" cy="3" r="2" fill={ink} />
        </g>
      </>
    ),
  },
  soap: {
    tone: "sky",
    draw: () => (
      <>
        <ellipse cx="100" cy="168" rx="88" ry="24" fill={C.paper} />
        <ellipse cx="100" cy="164" rx="70" ry="15" fill={ink} opacity=".08" />
        {SHELLS.map(([x, y, c]) => (
          <g key={x} transform={`translate(${x} ${y})`} fill={c}>
            {[-50, -25, 0, 25, 50].map((a) => <ellipse key={a} cy="-20" rx="8" ry="22" transform={`rotate(${a})`} />)}
            <circle r="7" />
          </g>
        ))}
        <rect x="122" y="134" width="46" height="28" rx="13" fill={C.mint} />
        <circle cx="156" cy="118" r="6" fill="#fff" opacity=".8" /><circle cx="168" cy="104" r="4" fill="#fff" opacity=".8" />
      </>
    ),
  },
};

/* ─────────────────────────── public ─────────────────────────── */

export function toneOf(art: ArtSpec): Tone {
  if (art.tone) return art.tone;
  return "p" in art ? PEOPLE[art.p].tone : SCENES[art.s].tone;
}

export function Art({ art }: { art: ArtSpec }) {
  let body: ReactNode;
  if ("p" in art) {
    const base = PEOPLE[art.p];
    body = <Portrait f={{ ...base, mood: art.mood ?? base.mood, brows: art.brows ?? base.brows, prop: art.prop ?? base.prop }} />;
  } else {
    body = SCENES[art.s].draw(art.v);
  }
  const divine = "s" in art && art.v === "divine";
  return (
    <svg viewBox="0 -40 200 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
      <circle cx="100" cy="100" r="100" fill="#fff" opacity=".15" />
      {divine && (
        <g className="rays">
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d="M100 92L92 -40H108Z" fill={C.must} opacity=".22" transform={`rotate(${i * 30} 100 92)`} />
          ))}
          <circle cx="100" cy="92" r="60" fill={C.must} opacity=".18" />
        </g>
      )}
      {body}
      {divine && <ellipse cx="100" cy={art.s === "cat" ? 22 : 46} rx="30" ry="7" fill="none" stroke={C.must} strokeWidth="5" />}
    </svg>
  );
}
