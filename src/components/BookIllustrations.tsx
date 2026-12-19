export function FourPointStar({
  className = '',
  size = 20,
  color = 'currentColor',
}: {
  className?: string;
  size?: number;
  color?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 1.8L14.5 9.5L22.2 12L14.5 14.5L12 22.2L9.5 14.5L1.8 12L9.5 9.5L12 1.8Z"
        fill={color}
      />
    </svg>
  );
}

export function StorybookCrest({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 180 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M14 24H62"
        stroke="rgba(121, 78, 176, 0.35)"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M118 24H166"
        stroke="rgba(121, 78, 176, 0.35)"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M90 38C90 38 74 28.5 74 18C74 13 77.8 9.5 82.5 9.5C85.8 9.5 88.5 11.4 90 14.2C91.5 11.4 94.2 9.5 97.5 9.5C102.2 9.5 106 13 106 18C106 28.5 90 38 90 38Z"
        fill="url(#crestGrad)"
        stroke="rgba(121, 78, 176, 0.25)"
        strokeWidth="1"
      />
      <path
        d="M90 4L91.6 8.2L95.8 9.8L91.6 11.4L90 15.6L88.4 11.4L84.2 9.8L88.4 8.2L90 4Z"
        fill="#D9B36C"
        opacity="0.9"
      />
      <circle cx="67" cy="24" r="2.2" fill="rgba(169, 134, 214, 0.65)" />
      <circle cx="113" cy="24" r="2.2" fill="rgba(169, 134, 214, 0.65)" />
      <defs>
        <linearGradient id="crestGrad" x1="74" y1="9.5" x2="106" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#DFB3EB" />
          <stop offset="0.55" stopColor="#C394E2" />
          <stop offset="1" stopColor="#DF8FB5" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Cute original SVG illustration of a tiny pickle & falafel inside a storybook frame
 * celebrating the iconic random story reply.
 */
export function PicklesAndFalafelIllustration({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 120" fill="none" className={className} aria-hidden="true">
      {/* Soft lavender cushion */}
      <ellipse cx="110" cy="96" rx="76" ry="11" fill="rgba(121, 78, 176, 0.08)" />

      {/* Cute happy pickle */}
      <g transform="translate(56, 20) rotate(-14)">
        <rect
          x="0"
          y="0"
          width="40"
          height="72"
          rx="20"
          fill="#9ED39E"
          stroke="#568959"
          strokeWidth="2.2"
        />
        <rect x="8" y="10" width="6" height="16" rx="3" fill="rgba(255,255,255,0.45)" />
        <circle cx="12" cy="40" r="2" fill="#70A873" />
        <circle cx="29" cy="52" r="2.2" fill="#70A873" />
        <circle cx="15" cy="58" r="1.8" fill="#70A873" />
        {/* Eyes & smile */}
        <circle cx="15" cy="31" r="2.3" fill="#2F3B2F" />
        <circle cx="27" cy="31" r="2.3" fill="#2F3B2F" />
        <path d="M18 37C19.5 39.5 22.5 39.5 24 37" stroke="#2F3B2F" strokeWidth="1.8" strokeLinecap="round" />
        {/* Tiny blush */}
        <circle cx="10.5" cy="35" r="2.4" fill="rgba(232, 134, 166, 0.55)" />
        <circle cx="31.5" cy="35" r="2.4" fill="rgba(232, 134, 166, 0.55)" />
        {/* Tiny gold crown for being "more important" */}
        <path
          d="M11 2L14 -7L20 -2L26 -7L29 2Z"
          fill="#E8C272"
          stroke="#B48537"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </g>

      {/* Little heart spark between them */}
      <path
        d="M112 52C112 52 103 46.5 103 40.5C103 37.5 105.3 35.5 108 35.5C109.7 35.5 111.2 36.4 112 37.8C112.8 36.4 114.3 35.5 116 35.5C118.7 35.5 121 37.5 121 40.5C121 46.5 112 52 112 52Z"
        fill="#E18BB3"
      />
      <path d="M112 24L113.5 28L117.5 29.5L113.5 31L112 35L110.5 31L106.5 29.5L110.5 28L112 24Z" fill="#D5B06B" />

      {/* Cute falafel */}
      <g transform="translate(132, 42)">
        <circle cx="24" cy="24" r="24" fill="#C99962" stroke="#8F6338" strokeWidth="2.2" />
        <circle cx="14" cy="14" r="2" fill="#E3C196" />
        <circle cx="34" cy="12" r="1.6" fill="#E3C196" />
        <circle cx="36" cy="34" r="2" fill="#A67645" />
        <circle cx="12" cy="35" r="1.7" fill="#A67645" />
        {/* Eyes & tiny surprised mouth */}
        <circle cx="17" cy="23" r="2.2" fill="#3B2A1A" />
        <circle cx="31" cy="23" r="2.2" fill="#3B2A1A" />
        <circle cx="24" cy="29.5" r="2" fill="#3B2A1A" />
        <circle cx="12" cy="27" r="2.2" fill="rgba(232, 134, 166, 0.45)" />
        <circle cx="36" cy="27" r="2.2" fill="rgba(232, 134, 166, 0.45)" />
      </g>
    </svg>
  );
}

/**
 * Ornate lavender padlock-heart illustration for Chapter Six.
 */
export function LockedHeartIllustration({
  unlocked,
  progressRatio,
  className = '',
}: {
  unlocked: boolean;
  progressRatio: number;
  className?: string;
}) {
  const ringCircumference = 2 * Math.PI * 66;
  const strokeDashoffset = ringCircumference * (1 - Math.min(1, Math.max(0, progressRatio)));

  return (
    <svg viewBox="0 0 180 180" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="heartAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={unlocked ? 'rgba(231, 148, 190, 0.65)' : 'rgba(169, 134, 214, 0.5)'} />
          <stop offset="100%" stopColor="rgba(169, 134, 214, 0)" />
        </radialGradient>
        <linearGradient id="heartFill" x1="40" y1="45" x2="140" y2="145" gradientUnits="userSpaceOnUse">
          <stop stopColor={unlocked ? '#EFA1C4' : '#CFB0EC'} />
          <stop offset="0.55" stopColor={unlocked ? '#C98BE5' : '#9E73CE'} />
          <stop offset="1" stopColor={unlocked ? '#A472D9' : '#7A4FAF'} />
        </linearGradient>
      </defs>

      {/* Glowing halo */}
      <circle cx="90" cy="92" r="82" fill="url(#heartAura)" />

      {/* Collection progress ring */}
      <circle
        cx="90"
        cy="92"
        r="66"
        stroke="rgba(121, 78, 176, 0.14)"
        strokeWidth="3.5"
        fill="none"
      />
      <circle
        cx="90"
        cy="92"
        r="66"
        stroke="url(#heartFill)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray={ringCircumference}
        strokeDashoffset={strokeDashoffset}
        transform="rotate(-90 90 92)"
        style={{ transition: 'stroke-dashoffset 450ms cubic-bezier(0.16, 1, 0.3, 1)' }}
      />

      {/* Heart body */}
      <path
        d="M90 134C90 134 45 106.5 45 75.5C45 61 56 50 69.5 50C78.5 50 86 55.2 90 62.6C94 55.2 101.5 50 110.5 50C124 50 135 61 135 75.5C135 106.5 90 134 90 134Z"
        fill="url(#heartFill)"
        stroke="rgba(255, 255, 255, 0.85)"
        strokeWidth="2.5"
      />

      {/* Soft sheen */}
      <path
        d="M57 74C57 66 63 60 70 60"
        stroke="rgba(255,255,255,0.6)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Tiny keyhole or sparkle star when unlocked */}
      {!unlocked ? (
        <g>
          <circle cx="90" cy="84" r="6" fill="rgba(255, 253, 255, 0.92)" />
          <path d="M87 88H93L95 101H85L87 88Z" fill="rgba(255, 253, 255, 0.92)" />
        </g>
      ) : (
        <g>
          <path
            d="M90 74L94 84L104 88L94 92L90 102L86 92L76 88L86 84L90 74Z"
            fill="#FFF7DE"
          />
          <circle cx="90" cy="88" r="3" fill="#E6B966" />
        </g>
      )}
    </svg>
  );
}

/**
 * Custom dreamy lavender vinyl disc illustration for the soundtrack player.
 */
export function LavenderVinylIllustration({
  isPlaying,
  className = '',
}: {
  isPlaying: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative aspect-square rounded-full flex items-center justify-center shadow-lg ${className}`}
      style={{
        background:
          'radial-gradient(circle at 35% 30%, #4E3970 0%, #2C1E44 46%, #1B122C 78%, #342352 100%)',
        boxShadow: '0 14px 36px -14px rgba(45, 26, 78, 0.55), inset 0 0 0 2px rgba(255,255,255,0.1)',
      }}
      aria-hidden="true"
    >
      <div
        className={`w-full h-full rounded-full flex items-center justify-center ${
          isPlaying ? 'animate-spin-slow' : ''
        }`}
      >
        {/* Subtle vinyl grooves */}
        <div className="w-[88%] h-[88%] rounded-full border border-white/10 flex items-center justify-center">
          <div className="w-[80%] h-[80%] rounded-full border border-white/10 flex items-center justify-center">
            <div className="w-[74%] h-[74%] rounded-full border border-white/10 flex items-center justify-center">
              {/* Pastel center label */}
              <div
                className="w-[62%] h-[62%] rounded-full flex flex-col items-center justify-center border-2 border-white/60 shadow-inner"
                style={{
                  background: 'linear-gradient(135deg, #F4DBF0 0%, #D9C0F2 55%, #B997E5 100%)',
                }}
              >
                <span className="font-serif text-[11px] font-semibold tracking-wider text-[#3B2657] leading-none">
                  SPECIAL
                </span>
                <span className="w-3.5 h-3.5 mt-1.5 rounded-full bg-[#2A1D40] border-2 border-white/80" />
                <span className="font-serif italic text-[9px] text-[#553878] mt-1 leading-none">
                  For Loly
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle light reflection sheen */}
      <div
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          background:
            'conic-gradient(from 40deg, transparent 0deg, rgba(255,255,255,0.12) 26deg, transparent 58deg, transparent 180deg, rgba(255,255,255,0.08) 210deg, transparent 245deg)',
        }}
      />
    </div>
  );
}
