import {
  BookOpen,
  GraduationCap,
  HandHeart,
  Heart,
  HeartHandshake,
  Smile,
  Sprout,
  Sun,
} from 'lucide-react';

/**
 * Custom delicate line-art emblem: two open hands cradling a young sprout and heart.
 */
function HelpingHandsSprout({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Heart / Sprout cradled above */}
      <path d="M60 49c0-9 10-16 19-14-1 10-8 17-19 14Z" />
      <path d="M60 49c0-9-10-16-19-14 1 10 8 17 19 14Z" />
      <path d="M60 66V38" />
      <circle cx="60" cy="24" r="3.5" />
      {/* Left cupped helping hand */}
      <path d="M18 68c2 16 14 28 32 31h6" />
      <path d="M18 68c5-2 10 2 12 8 3 9 11 14 21 15" />
      <path d="M29 63c5-1 9 3 10 9" />
      <path d="M39 59c4 0 8 4 8 9" />
      {/* Right cupped helping hand */}
      <path d="M102 68c-2 16-14 28-32 31h-6" />
      <path d="M102 68c-5-2-10 2-12 8-3 9-11 14-21 15" />
      <path d="M91 63c-5-1-9 3-10 9" />
      <path d="M81 59c-4 0-8 4-8 9" />
      {/* Gentle bottom arc */}
      <path d="M38 106h44" strokeOpacity="0.65" />
    </svg>
  );
}

/**
 * Custom delicate line-art emblem: open outstretched hand offering a heart.
 */
function OpenSupportHand({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Floating heart */}
      <path d="M60 44s-14-9.2-14-18.5a7.5 7.5 0 0 1 14-3.7 7.5 7.5 0 0 1 14 3.7C74 34.8 60 44 60 44Z" />
      {/* Supporting rays */}
      <path d="M60 10v4" strokeOpacity="0.6" />
      <path d="M40 16l3 3" strokeOpacity="0.6" />
      <path d="M80 16l-3 3" strokeOpacity="0.6" />
      {/* Open palm & wrist */}
      <path d="M22 76h18c7 0 12 2 17 6h24c5 0 9 3.5 9 8s-4 8-9 8H45c-6 0-12-2-17-6l-6-4" />
      <path d="M42 76c1-5 6-8 12-8h15c5 0 8 3 8 7s-3 7-8 7H55" />
      <path d="M22 70v28" strokeOpacity="0.7" />
      <path d="M12 72h10v24H12" strokeOpacity="0.55" />
    </svg>
  );
}

/**
 * Custom delicate line-art emblem: leaf with radiating solidarity arcs.
 */
function SolidarityPalm({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Stylized supportive palm fingers */}
      <path d="M50 82c-16 0-26-10-26-26V39a4 4 0 0 1 8 0v13" />
      <path d="M32 42V25a4 4 0 0 1 8 0v22" />
      <path d="M40 28V19a4 4 0 0 1 8 0v28" />
      <path d="M48 25v-3a4 4 0 0 1 8 0v26" />
      <path d="M56 30c0-2 2-4 4-4a4 4 0 0 1 4 4v26c0 16-6 26-14 26Z" />
      <path d="M64 49l9-8a4 4 0 0 1 5.5 5.8L68 62c-4 6-10 20-18 20" />
      {/* Tiny heart on palm */}
      <path d="M48 64s-6-4-6-8a3.2 3.2 0 0 1 6-1.6 3.2 3.2 0 0 1 6 1.6c0 4-6 8-6 8Z" />
    </svg>
  );
}

/**
 * Tasteful, low-contrast decorative background layer across light page surfaces.
 * Features helping-hand line art and subtle education/solidarity icons.
 */
export function SiteBackgroundMotifs() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Soft top-right emerald glow & bottom-left warm sun wash */}
      <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(27,122,67,0.065),transparent_70%)]" />
      <div className="absolute top-[42%] -left-28 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(217,119,6,0.055),transparent_70%)]" />
      <div className="absolute -bottom-24 right-[10%] h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(15,76,41,0.06),transparent_70%)]" />

      {/* Upper left: Cupped helping hands cradling a sprout */}
      <HelpingHandsSprout className="absolute top-24 -left-10 h-44 w-44 -rotate-12 text-[#0F4C29]/[0.075] sm:left-2 sm:h-52 sm:w-52 lg:left-6 lg:h-60 lg:w-60" />

      {/* Upper right: Open hand offering a heart */}
      <OpenSupportHand className="absolute top-36 -right-8 h-40 w-40 rotate-12 text-[#B45309]/[0.075] sm:right-3 sm:h-48 sm:w-48 lg:right-8 lg:h-56 lg:w-56" />

      {/* Mid left: HandHeart icon */}
      <HandHeart
        strokeWidth={1.35}
        className="absolute top-[44%] left-3 h-24 w-24 rotate-[-14deg] text-[#0F4C29]/[0.07] sm:left-8 sm:h-28 sm:w-28 lg:left-12 lg:h-32 lg:w-32"
      />

      {/* Mid right: Supportive palm with heart */}
      <SolidarityPalm className="absolute top-[50%] -right-6 h-40 w-40 rotate-[-10deg] text-[#1B7A43]/[0.07] sm:right-4 sm:h-44 sm:w-44 lg:right-10 lg:h-52 lg:w-52" />

      {/* Lower left: Helping hands + HeartHandshake */}
      <HeartHandshake
        strokeWidth={1.35}
        className="absolute bottom-24 left-4 h-28 w-28 rotate-[10deg] text-[#B45309]/[0.07] sm:left-10 sm:h-32 sm:w-32 lg:left-14 lg:h-36 lg:w-36"
      />

      {/* Lower right: Cupped hands sprout mirror */}
      <HelpingHandsSprout className="absolute bottom-14 -right-10 h-44 w-44 rotate-[14deg] text-[#0F4C29]/[0.07] sm:right-4 sm:h-52 sm:w-52 lg:right-10" />

      {/* Delicate thematic secondary icons echoing childhood, care & education */}
      <BookOpen
        strokeWidth={1.4}
        className="hidden lg:block absolute top-[26%] left-[2.5%] h-14 w-14 -rotate-6 text-[#1B7A43]/[0.065]"
      />
      <GraduationCap
        strokeWidth={1.4}
        className="hidden lg:block absolute top-[22%] right-[3%] h-16 w-16 rotate-12 text-[#0F4C29]/[0.065]"
      />
      <Sprout
        strokeWidth={1.4}
        className="hidden md:block absolute top-[66%] left-[3%] h-14 w-14 rotate-[-12deg] text-[#289652]/[0.07]"
      />
      <Sun
        strokeWidth={1.35}
        className="hidden lg:block absolute top-[35%] right-[2.5%] h-14 w-14 text-[#D97706]/[0.07]"
      />
      <Heart
        strokeWidth={1.4}
        className="hidden md:block absolute bottom-[40%] left-[4%] h-11 w-11 rotate-12 text-[#B45309]/[0.065]"
      />
      <Smile
        strokeWidth={1.4}
        className="hidden lg:block absolute bottom-[30%] right-[3.5%] h-12 w-12 -rotate-12 text-[#0F4C29]/[0.065]"
      />
    </div>
  );
}
