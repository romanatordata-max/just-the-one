import { C } from "./Art";

/**
 * The title screen's house at night: windows cycling slowly through party colours,
 * a crowd bobbing behind one, Gerald in another, notes drifting from the chimney.
 * December adds a wreath and fairy lights along the roof.
 */
export function House({ month, open = false }: { month: number; open?: boolean }) {
  const xmas = month === 11;
  const hearts = month === 1;
  const spring = month === 2 || month === 3;
  const autumn = month === 9;
  const bunting = !xmas && !hearts && !spring && !autumn;
  const ink = C.ink;
  const wall = "#3b2a3c";
  const roof = "#221826";
  const windows = [
    { x: 86, y: 116, w: 40, h: 30, d: 0 },
    { x: 174, y: 116, w: 40, h: 30, d: -2.6 },
    { x: 86, y: 160, w: 40, h: 34, d: -5.2 },
    { x: 174, y: 160, w: 40, h: 34, d: -1.3 },
  ];
  const bulbs = Array.from({ length: 11 }, (_, i) => i);

  return (
    <svg className="house" data-open={open || undefined} viewBox="14 8 272 236" role="img" aria-label="A house at night with a party going on inside">
      <defs>
        <clipPath id="crowd-window">
          <rect x="86" y="160" width="40" height="34" />
        </clipPath>
      </defs>
      {/* sky */}
      <path d="M246 21a17 17 0 1 0 17 25a14 14 0 0 1-17-25Z" fill={C.paper} opacity=".9" />
      {[
        [34, 30],
        [70, 56],
        [118, 22],
        [204, 18],
        [276, 82],
        [22, 96],
      ].map(([x, y], i) => (
        <circle key={i} className="star" cx={x} cy={y} r="1.7" fill={C.paper} style={{ animationDelay: `${-i * 0.9}s` }} />
      ))}

      {/* light spilling on the lawn */}
      <path className="spill" d="M88 212L80 224H134L124 212Z" style={{ animationDelay: "-5.2s" }} />
      <path className="spill" d="M176 212L166 224H220L212 212Z" style={{ animationDelay: "-1.3s" }} />
      <ellipse cx="150" cy="216" rx="128" ry="12" fill="#1a1420" opacity=".85" />

      {/* chimney and notes */}
      <rect x="194" y="50" width="18" height="38" fill={roof} />
      {["♪", "♫", "♪"].map((n, i) => (
        <text key={i} className="note" x={200 + i * 8} y="46" fontSize="15" fill={C.paper} style={{ animationDelay: `${-i * 1.6}s` }}>
          {n}
        </text>
      ))}

      {/* house */}
      <rect x="70" y="100" width="160" height="114" fill={wall} />
      <path d="M56 104L150 38L244 104Z" fill={roof} />
      <circle cx="150" cy="78" r="11" className="win" style={{ animationDelay: "-3.9s" }} />
      <path d="M139 78H161M150 67V89" stroke={roof} strokeWidth="2.5" />

      {windows.map((w, i) => (
        <g key={i}>
          <rect className="win" x={w.x} y={w.y} width={w.w} height={w.h} rx="2" style={{ animationDelay: `${w.d}s` }} />
          {i === 2 && (
            <g fill={ink} opacity=".85" clipPath="url(#crowd-window)">
              <g className="bob">
                <circle cx="96" cy="181" r="5" />
                <path d="M88 204V193q0-7 8-7t8 7V204Z" />
              </g>
              <g className="bob" style={{ animationDelay: "-.4s" }}>
                <circle cx="110" cy="178" r="5.4" />
                <path d="M101 204V191q0-7 9-7t9 7V204Z" />
              </g>
              <g className="bob" style={{ animationDelay: "-.2s" }}>
                <circle cx="122" cy="184" r="4.5" />
                <path d="M115 204V195q0-6 7-6t7 6V204Z" />
              </g>
            </g>
          )}
          {i === 3 && (
            <g fill={ink} opacity=".85">
              <path d="M186 194h16l-2-8h-12Z" />
              <path d="M194 186q-10-6-12-16q8 4 12 12q2-12 10-18q-2 12-8 18q8-6 14-4q-6 6-16 8Z" />
            </g>
          )}
          <path
            d={`M${w.x + w.w / 2} ${w.y}V${w.y + w.h}M${w.x} ${w.y + w.h / 2}H${w.x + w.w}`}
            stroke={wall}
            strokeWidth="3"
          />
          <rect x={w.x - 3} y={w.y + w.h} width={w.w + 6} height="4" fill={roof} />
        </g>
      ))}

      {/* front door: closed until you say "go on then" */}
      <rect className="win" x="135" y="152" width="30" height="8" rx="1" style={{ animationDelay: "-6.5s" }} />
      <path d="M145 152V160M155 152V160" stroke={wall} strokeWidth="2" />
      <rect className="doorway" x="135" y="162" width="30" height="52" />
      <path className="doorspill" d="M135 214L110 238H190L165 214Z" />
      <g className="door">
        <rect x="135" y="162" width="30" height="52" fill={C.brick} />
        <rect x="140" y="167" width="20" height="18" rx="1.5" fill={ink} opacity=".18" />
        <rect x="140" y="190" width="20" height="19" rx="1.5" fill={ink} opacity=".18" />
        <circle cx="159" cy="190" r="2" fill={C.must} />
        {xmas && (
          <>
            <circle cx="150" cy="177" r="7" fill="none" stroke={C.moss} strokeWidth="4" />
            <circle cx="150" cy="171" r="1.8" fill={C.rose} />
          </>
        )}
      </g>
      <rect x="128" y="214" width="44" height="5" rx="1.5" fill={roof} />

      {(bunting || spring) && (
        <>
          <path d="M60 106Q150 126 240 106" fill="none" stroke={C.paper} strokeWidth="1" opacity=".5" />
          {Array.from({ length: 10 }, (_, i) => {
            const x = 70 + i * 17;
            const y = 108 + Math.sin((i / 9) * Math.PI) * 9;
            const fill = (spring ? [C.mint, C.sky, "#F7C8DA", C.must] : [C.rose, C.must, C.teal, C.sky])[i % 4];
            return <path key={i} d={`M${x - 6} ${y}H${x + 6}L${x} ${y + 11}Z`} fill={fill} opacity=".9" />;
          })}
        </>
      )}
      {spring && (
        <g>
          {[
            [118, 212, C.mint],
            [182, 213, "#F7C8DA"],
          ].map(([x, y, c], i) => (
            <ellipse key={i} cx={x as number} cy={y as number} rx="5" ry="7" fill={c as string} />
          ))}
        </g>
      )}
      {hearts && (
        <>
          <path d="M60 106Q150 126 240 106" fill="none" stroke={C.paper} strokeWidth="1" opacity=".5" />
          {Array.from({ length: 9 }, (_, i) => {
            const x = 72 + i * 19;
            const y = 112 + Math.sin((i / 8) * Math.PI) * 9;
            return (
              <path
                key={i}
                className="bulb"
                style={{ animationDelay: `${-i * 0.4}s` }}
                d={`M${x} ${y + 6}l-6-6a3.6 3.6 0 0 1 6-4a3.6 3.6 0 0 1 6 4Z`}
                fill={i % 2 ? C.rose : "#F7C8DA"}
              />
            );
          })}
        </>
      )}
      {autumn && (
        <g>
          {[
            [120, 210, 9],
            [182, 211, 7],
          ].map(([x, y, r], i) => (
            <g key={i}>
              <ellipse cx={x as number} cy={y as number} rx={(r as number) * 1.3} ry={r as number} fill={C.tang} />
              <rect x={(x as number) - 1.5} y={(y as number) - (r as number) - 4} width="3" height="5" fill={C.moss} />
              <path d={`M${(x as number) - 4} ${(y as number) - 1}h2M${(x as number) + 2} ${(y as number) - 1}h2`} stroke="#FFD27A" strokeWidth="1.5" />
            </g>
          ))}
        </g>
      )}
      {xmas && (
        <>
          <path d="M56 104L150 38L244 104" fill="none" stroke={ink} strokeWidth="1" opacity=".6" />
          {bulbs.map((i) => {
            const t = i / (bulbs.length - 1);
            const x = 60 + t * 180;
            const y = t < 0.5 ? 104 - (t / 0.5) * 64 : 40 + ((t - 0.5) / 0.5) * 64;
            const fill = [C.rose, C.must, C.mint, C.sky][i % 4];
            return <circle key={i} className="bulb" cx={x} cy={y + 3} r="2.6" fill={fill} style={{ animationDelay: `${-i * 0.37}s` }} />;
          })}
        </>
      )}
    </svg>
  );
}
