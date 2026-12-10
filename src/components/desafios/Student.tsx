"use client";

export type Pose = "idle" | "walk" | "think" | "cheer" | "oops";

const SKIN = "#8a5a3c";
const HAIR = "#17110d";

/**
 * The student who walks into the classroom. Drawn in SVG, posed with CSS classes:
 * `front` shows the face (outside), `back` shows the hoodie from behind (in front of the board).
 */
export function Student({
  pose = "idle",
  view = "front",
  className = "",
  ...rest
}: { pose?: Pose; view?: "front" | "back"; className?: string } & Omit<React.SVGProps<SVGSVGElement>, "viewBox">) {
  return (
    <svg {...rest} viewBox="0 0 80 150" className={`st st-${pose} overflow-visible ${className}`} aria-hidden="true">
      <ellipse cx="40" cy="146" rx="22" ry="4" fill="#000" opacity="0.35" className="st-shadow" />
      <g className="st-body">
        {/* legs */}
        <g className="st-leg st-leg-l">
          <rect x="27" y="94" width="11" height="40" rx="5" fill="var(--line-strong)" />
          <rect x="24" y="130" width="16" height="9" rx="4" fill="var(--ink)" />
        </g>
        <g className="st-leg st-leg-r">
          <rect x="42" y="94" width="11" height="40" rx="5" fill="#22324f" />
          <rect x="40" y="130" width="16" height="9" rx="4" fill="#cfd8e3" />
        </g>
        {/* arms */}
        <g className="st-arm st-arm-l">
          <rect x="11" y="56" width="10" height="36" rx="5" fill="var(--suez-deep)" />
          <circle cx="16" cy="92" r="5" fill={SKIN} />
        </g>
        <g className="st-arm st-arm-r">
          <rect x="59" y="56" width="10" height="36" rx="5" fill="var(--suez-deep)" />
          <circle cx="64" cy="92" r="5" fill={SKIN} />
        </g>
        {/* hoodie */}
        <rect x="19" y="50" width="42" height="50" rx="13" fill="var(--suez)" />
        {view === "front" ? (
          <>
            <path d="M31 52 L40 64 L49 52" stroke="var(--on-suez)" strokeWidth="2" fill="none" opacity="0.5" />
            <text x="40" y="86" textAnchor="middle" fontSize="10" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--on-suez)">
              {"</>"}
            </text>
          </>
        ) : (
          <>
            <path d="M24 52 Q40 74 56 52" fill="var(--suez-deep)" />
            <text x="40" y="88" textAnchor="middle" fontSize="7.5" fontFamily="var(--font-mono)" fontWeight="700" fill="var(--on-suez)" letterSpacing="1">
              SUEZ
            </text>
          </>
        )}
        {/* head */}
        <g className="st-head">
          <rect x="35" y="44" width="10" height="9" fill={SKIN} />
          <circle cx="40" cy="31" r="18" fill={SKIN} />
          {view === "front" ? (
            <>
              <path d="M22 28 Q22 11 40 11 Q58 11 58 28 Q52 19 40 20 Q28 19 22 28Z" fill={HAIR} />
              {[24, 30, 36, 42, 48, 54].map((x, i) => (
                <circle key={x} cx={x} cy={i % 2 ? 15 : 17} r="5" fill={HAIR} />
              ))}
              <g className="st-eyes">
                <circle cx="33" cy="32" r="2.3" fill={HAIR} />
                <circle cx="47" cy="32" r="2.3" fill={HAIR} />
              </g>
              <path className="st-mouth" d="M34 39 Q40 44 46 39" stroke={HAIR} strokeWidth="2" strokeLinecap="round" fill="none" />
            </>
          ) : (
            <>
              <circle cx="40" cy="29" r="18.5" fill={HAIR} />
              {[24, 30, 36, 42, 48, 54].map((x, i) => (
                <circle key={x} cx={x} cy={i % 2 ? 13 : 15} r="5" fill={HAIR} />
              ))}
              <circle cx="21.5" cy="32" r="3.5" fill={SKIN} />
              <circle cx="58.5" cy="32" r="3.5" fill={SKIN} />
            </>
          )}
        </g>
      </g>
      <style>{`
        .st .st-leg, .st .st-arm { transform-box: fill-box; transform-origin: 50% 0; }
        .st .st-head { transform-box: fill-box; transform-origin: 50% 90%; transition: transform 300ms var(--ease-out); }
        .st .st-arm { transition: transform 350ms var(--ease-out); }
        .st-idle .st-body { animation: st-breathe 3s ease-in-out infinite; }
        .st-walk .st-body { animation: st-bob 0.36s ease-in-out infinite alternate; }
        .st-walk .st-leg-l, .st-walk .st-arm-r { animation: st-swing 0.36s ease-in-out infinite alternate; }
        .st-walk .st-leg-r, .st-walk .st-arm-l { animation: st-swing 0.36s ease-in-out infinite alternate-reverse; }
        .st-think .st-head { transform: rotate(-8deg); }
        .st-think .st-arm-r { transform: rotate(-150deg) translateY(-6px); }
        .st-cheer .st-body { animation: st-jump 0.5s cubic-bezier(0.16,1,0.3,1) 2; }
        .st-cheer .st-arm-l { transform: rotate(155deg); }
        .st-cheer .st-arm-r { transform: rotate(-155deg); }
        .st-oops .st-head { animation: st-shake 0.5s ease-in-out 1; }
        .st-oops .st-arm-l { transform: rotate(25deg); }
        .st-oops .st-arm-r { transform: rotate(-25deg); }
        @keyframes st-breathe { 50% { transform: translateY(1.5px); } }
        @keyframes st-bob { to { transform: translateY(-3px); } }
        @keyframes st-swing { from { transform: rotate(-22deg); } to { transform: rotate(22deg); } }
        @keyframes st-jump { 50% { transform: translateY(-22px); } }
        @keyframes st-shake { 20% { transform: rotate(-12deg); } 40% { transform: rotate(12deg); } 60% { transform: rotate(-8deg); } 80% { transform: rotate(6deg); } }
        @media (prefers-reduced-motion: reduce) {
          .st *, .st { animation: none !important; transition: none !important; }
        }
      `}</style>
    </svg>
  );
}
