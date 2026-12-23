import { useId } from 'react';

interface MotifTileProps {
  patternId: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  primaryOpacity: number;
  secondaryOpacity: number;
  accentOpacity: number;
  tileSize: number;
}

/**
 * Shared mathematically spaced SVG tile with clear visual hierarchy:
 * - Tier 1 (Primary hands, larger): Quadrant A (top-left) & Quadrant D (bottom-right)
 * - Tier 2 (Secondary education/solidarity icons, smaller): Quadrant B (top-right) & Quadrant C (bottom-left)
 * - Tier 3 (Minimal sprout accent): exact center, wide breathing room on all sides.
 * Zero overlapping elements on desktop, tablet, or mobile.
 */
function SolidarityPatternDefs({
  patternId,
  primaryColor,
  secondaryColor,
  accentColor,
  primaryOpacity,
  secondaryOpacity,
  accentOpacity,
  tileSize,
}: MotifTileProps) {
  const half = tileSize / 2;
  const q1 = tileSize * 0.25;
  const q3 = tileSize * 0.75;

  return (
    <defs>
      <pattern
        id={patternId}
        width={tileSize}
        height={tileSize}
        patternUnits="userSpaceOnUse"
      >
        {/* Tier 1 — Primary A (Top-left quadrant): Cupped helping hands cradling a sprout */}
        <g
          transform={`translate(${q1} ${q1}) scale(0.72) translate(-60 -60)`}
          fill="none"
          stroke={primaryColor}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={primaryOpacity}
        >
          <path d="M60 49c0-9 10-16 19-14-1 10-8 17-19 14Z" />
          <path d="M60 49c0-9-10-16-19-14 1 10 8 17 19 14Z" />
          <path d="M60 66V38" />
          <circle cx="60" cy="24" r="3.5" />
          <path d="M18 68c2 16 14 28 32 31h6" />
          <path d="M18 68c5-2 10 2 12 8 3 9 11 14 21 15" />
          <path d="M29 63c5-1 9 3 10 9" />
          <path d="M102 68c-2 16-14 28-32 31h-6" />
          <path d="M102 68c-5-2-10 2-12 8-3 9-11 14-21 15" />
          <path d="M91 63c-5-1-9 3-10 9" />
          <path d="M38 106h44" strokeOpacity="0.65" />
        </g>

        {/* Tier 2 — Secondary B (Top-right quadrant): Open book (education) */}
        <g
          transform={`translate(${q3} ${q1}) scale(1.55) translate(-12 -12)`}
          fill="none"
          stroke={secondaryColor}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={secondaryOpacity}
        >
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </g>

        {/* Tier 2 — Secondary C (Bottom-left quadrant): Heart (solidarity & care) */}
        <g
          transform={`translate(${q1} ${q3}) scale(1.48) translate(-12 -12)`}
          fill="none"
          stroke={secondaryColor}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={secondaryOpacity}
        >
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </g>

        {/* Tier 1 — Primary D (Bottom-right quadrant): Open hand offering a heart */}
        <g
          transform={`translate(${q3} ${q3}) scale(0.74) translate(-58 -58)`}
          fill="none"
          stroke={primaryColor}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={primaryOpacity}
        >
          <path d="M60 44s-14-9.2-14-18.5a7.5 7.5 0 0 1 14-3.7 7.5 7.5 0 0 1 14 3.7C74 34.8 60 44 60 44Z" />
          <path d="M22 76h18c7 0 12 2 17 6h24c5 0 9 3.5 9 8s-4 8-9 8H45c-6 0-12-2-17-6l-6-4" />
          <path d="M42 76c1-5 6-8 12-8h15c5 0 8 3 8 7s-3 7-8 7H55" />
          <path d="M22 70v28" strokeOpacity="0.7" />
        </g>

        {/* Tier 3 — Subtle center accent: small sprout (growth & hope) */}
        <g
          transform={`translate(${half} ${half}) scale(1.12) translate(-12 -12)`}
          fill="none"
          stroke={accentColor}
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={accentOpacity}
        >
          <path d="M7 20h10" />
          <path d="M10 20c5.5-2.5.8-6.4 3-10" />
          <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
          <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
        </g>
      </pattern>
    </defs>
  );
}

/**
 * Clean, well-spaced, hierarchical helping-hands & solidarity pattern across light page backgrounds.
 * No overlapping floating icons.
 */
export function SiteBackgroundMotifs() {
  const patternId = useId();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Soft ambient brand washes */}
      <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(27,122,67,0.075),transparent_70%)]" />
      <div className="absolute top-[42%] -left-28 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(217,119,6,0.06),transparent_70%)]" />
      <div className="absolute -bottom-24 right-[10%] h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(15,76,41,0.07),transparent_70%)]" />

      {/* Perfectly spaced hierarchical repeating grid */}
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <SolidarityPatternDefs
          patternId={patternId}
          primaryColor="#0F4C29"
          secondaryColor="#B45309"
          accentColor="#1B7A43"
          primaryOpacity={0.18}
          secondaryOpacity={0.13}
          accentOpacity={0.11}
          tileSize={360}
        />
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

/**
 * Clean, well-spaced, hierarchical gold & mint helping-hands pattern inside dark green gradient sections
 * (video theater and footer). No overlapping floating icons.
 */
export function DarkSectionMotifs() {
  const patternId = useId();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <SolidarityPatternDefs
          patternId={patternId}
          primaryColor="#F6D57A"
          secondaryColor="#DCFCE7"
          accentColor="#BBF7D0"
          primaryOpacity={0.21}
          secondaryOpacity={0.15}
          accentOpacity={0.12}
          tileSize={340}
        />
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}
