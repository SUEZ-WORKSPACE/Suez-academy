"use client";

import { useEffect, useRef, useState } from "react";
import type { Track } from "@/content/academy";
import { toneVar } from "@/components/home/Sections";
import { gsap, prefersReduced } from "@/lib/motion";
import { Student, type Pose } from "./Student";

/** Fixed star field, so server and client render the same sky. */
const STARS = Array.from({ length: 46 }, (_, i) => {
  const r = (n: number) => ((Math.sin(i * 127.1 + n * 311.7) * 43758.5453) % 1 + 1) % 1;
  return { x: r(1) * 800, y: r(2) * 230, s: 0.6 + r(3) * 1.4, d: r(4) * 4 };
});

/** Luanda-ish skyline behind the house. */
const CITY = [
  [0, 360, 40], [44, 330, 30], [78, 345, 36], [118, 300, 26], [148, 338, 44], [560, 320, 34], [598, 290, 22],
  [624, 340, 40], [668, 310, 30], [702, 350, 46], [752, 326, 48],
] as const;

const START_X = 150;
const DOOR_X = 371;

/**
 * The academy house at night. When `entering` turns true, the student walks to the
 * door, the door opens, the student steps in and the camera dives through the door.
 */
export function House({ track, entering, onEntered }: { track: Track; entering: boolean; onEntered: () => void }) {
  const root = useRef<SVGSVGElement>(null);
  const [pose, setPose] = useState<Pose>("idle");
  const tone = toneVar(track.tone);

  useEffect(() => {
    const el = root.current;
    if (!entering || !el) return;
    if (prefersReduced()) {
      onEntered();
      return;
    }
    const q = gsap.utils.selector(el);
    const ctx = gsap.context(() => {
      setPose("walk");
      gsap
        .timeline({ onComplete: onEntered })
        .to(q("[data-walker]"), { x: DOOR_X, duration: 1.7, ease: "none" })
        .to(q("[data-door]"), { scaleX: 0.08, svgOrigin: "370 360", duration: 0.55, ease: "power2.inOut" }, "-=0.5")
        .call(() => setPose("idle"))
        .to(q("[data-walker]"), { scale: 0.8, opacity: 0, svgOrigin: "400 420", duration: 0.45, ease: "power1.in" })
        .to(q("[data-world]"), { scale: 3.4, svgOrigin: "400 362", duration: 1.05, ease: "power3.in" }, "-=0.15")
        .to(el, { opacity: 0, duration: 0.3 }, "-=0.3");
    }, el);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entering]);

  return (
    <svg ref={root} viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="h-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#03060d" />
          <stop offset="1" stopColor="#0d2142" />
        </linearGradient>
        <radialGradient id="h-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={tone} stopOpacity="0.55" />
          <stop offset="1" stopColor={tone} stopOpacity="0" />
        </radialGradient>
        <radialGradient id="h-lamp" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffd866" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ffd866" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g data-world>
        <rect width="800" height="500" fill="url(#h-sky)" />
        {STARS.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#e8eef6" className="h-star" style={{ animationDelay: `${s.d}s` }} />
        ))}
        <circle cx="680" cy="82" r="26" fill="#e8eef6" opacity="0.9" />
        <circle cx="692" cy="74" r="24" fill="#071022" />

        {CITY.map(([x, y, w], i) => (
          <g key={i} opacity="0.55">
            <rect x={x} y={y} width={w} height={420 - y} fill="#0b1830" />
            {Array.from({ length: Math.floor((420 - y) / 18) }).map((_, k) =>
              (i + k) % 3 ? <rect key={k} x={x + 6} y={y + 8 + k * 18} width="5" height="6" fill="#ffd866" opacity="0.35" /> : null,
            )}
          </g>
        ))}

        {/* ground */}
        <rect y="420" width="800" height="80" fill="#08111f" />
        <line x1="0" y1="420" x2="800" y2="420" stroke="var(--line-strong)" />
        <path d="M372 420 L428 420 L470 500 L330 500 Z" fill="#0f1d33" />

        {/* street lamp */}
        <circle cx="190" cy="300" r="70" fill="url(#h-lamp)" className="h-flicker" />
        <rect x="187" y="300" width="6" height="120" fill="var(--line-strong)" />
        <rect x="178" y="292" width="24" height="10" rx="3" fill="var(--line-strong)" />
        <rect x="183" y="300" width="14" height="5" fill="#ffd866" />

        {/* house */}
        <circle cx="400" cy="300" r="230" fill="url(#h-glow)" opacity="0.35" />
        <rect x="266" y="228" width="268" height="192" fill="var(--surface-2)" stroke="var(--line-strong)" strokeWidth="2" />
        {Array.from({ length: 8 }).map((_, k) => (
          <line key={k} x1="266" x2="534" y1={250 + k * 22} y2={250 + k * 22} stroke="var(--line)" />
        ))}
        <rect x="478" y="120" width="26" height="70" fill="#13233d" stroke="var(--line-strong)" strokeWidth="2" />
        <polygon points="244,232 400,126 556,232" fill="var(--navy)" stroke="var(--suez)" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="400" cy="192" r="18" fill="var(--ground)" stroke={tone} strokeWidth="2" />
        <text x="400" y="197" textAnchor="middle" fontSize="13" fontFamily="var(--font-mono)" fill={tone}>
          {track.glyph}
        </text>

        {/* windows */}
        {[284, 466].map((x) => (
          <g key={x}>
            <rect x={x} y="296" width="52" height="52" fill={tone} opacity="0.28" className="h-window" />
            <rect x={x} y="296" width="52" height="52" fill="none" stroke="var(--line-strong)" strokeWidth="3" />
            <line x1={x + 26} x2={x + 26} y1="296" y2="348" stroke="var(--line-strong)" strokeWidth="2.5" />
            <line x1={x} x2={x + 52} y1="322" y2="322" stroke="var(--line-strong)" strokeWidth="2.5" />
          </g>
        ))}

        {/* sign */}
        <rect x="326" y="244" width="148" height="34" rx="4" fill="var(--ground)" stroke={tone} strokeWidth="1.5" />
        <text x="400" y="266" textAnchor="middle" fontSize="13" fontFamily="var(--font-mono)" fill={tone} letterSpacing="1">
          sala/{track.code}
        </text>

        {/* doorway: warm light behind the door */}
        <rect x="370" y="300" width="60" height="120" fill={tone} opacity="0.85" />
        <rect x="370" y="300" width="60" height="120" fill="#fff" opacity="0.25" />
        <g data-door>
          <rect x="370" y="300" width="60" height="120" fill="#1a2c4a" stroke="var(--line-strong)" strokeWidth="2" />
          <rect x="378" y="310" width="44" height="44" rx="2" fill="none" stroke="var(--line-strong)" />
          <rect x="378" y="362" width="44" height="48" rx="2" fill="none" stroke="var(--line-strong)" />
          <circle cx="420" cy="362" r="3" fill="var(--type)" />
        </g>
        <rect x="364" y="296" width="72" height="6" fill="var(--line-strong)" />

        <g data-walker transform={`translate(${START_X} 0)`}>
          <Student pose={pose} view="front" x="0" y="312" width="59" height="110" />
        </g>
      </g>
      <style>{`
        .h-star { animation: h-tw 4s ease-in-out infinite; }
        .h-flicker { animation: h-fl 5s steps(1) infinite; }
        .h-window { animation: h-win 6s ease-in-out infinite; }
        @keyframes h-tw { 50% { opacity: 0.25; } }
        @keyframes h-fl { 0%, 100% { opacity: 1; } 92% { opacity: 0.6; } 94% { opacity: 1; } 96% { opacity: 0.7; } }
        @keyframes h-win { 50% { opacity: 0.45; } }
        @media (prefers-reduced-motion: reduce) { .h-star, .h-flicker, .h-window { animation: none; } }
      `}</style>
    </svg>
  );
}
