export function AstronautCat() {
  return (
    <div className="cat-float" style={{ width: '120px', height: '140px' }} aria-label="Astronaut cat floating in space">
      <svg viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Helmet */}
        <defs>
          <radialGradient id="helmetGradient" cx="35%" cy="30%">
            <stop offset="0%" stopColor="#e0d0ff" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.15" />
          </radialGradient>
          <linearGradient id="suitGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e0d0ff" />
            <stop offset="100%" stopColor="#c4a0ff" />
          </linearGradient>
        </defs>

        {/* Space dust trail */}
        <circle cx="15" cy="110" r="2" fill="#a855f7" opacity="0.4" />
        <circle cx="10" cy="120" r="1.5" fill="#ec4899" opacity="0.3" />
        <circle cx="20" cy="125" r="1" fill="#a855f7" opacity="0.3" />

        {/* Cat body/suit */}
        <ellipse cx="60" cy="95" rx="28" ry="25" fill="url(#suitGradient)" />
        {/* Chest patch */}
        <ellipse cx="60" cy="92" rx="12" ry="10" fill="#a855f7" opacity="0.2" />

        {/* Helmet sphere */}
        <circle cx="60" cy="50" r="32" fill="url(#helmetGradient)" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5" />
        {/* Helmet shine */}
        <ellipse cx="50" cy="40" rx="8" ry="10" fill="white" opacity="0.15" />

        {/* Cat ears */}
        <path d="M44 28 L40 18 L48 24 Z" fill="#c4a0ff" />
        <path d="M76 28 L80 18 L72 24 Z" fill="#c4a0ff" />
        <path d="M44 28 L42 22 L47 25 Z" fill="#ec4899" opacity="0.5" />
        <path d="M76 28 L78 22 L73 25 Z" fill="#ec4899" opacity="0.5" />

        {/* Cat face */}
        {/* Eyes */}
        <ellipse cx="50" cy="48" rx="4" ry="5" fill="#1a0a3e" />
        <ellipse cx="70" cy="48" rx="4" ry="5" fill="#1a0a3e" />
        <circle cx="51" cy="46" r="1.5" fill="white" />
        <circle cx="71" cy="46" r="1.5" fill="white" />

        {/* Nose */}
        <path d="M58 55 L60 58 L62 55 Z" fill="#ec4899" />

        {/* Mouth - smile */}
        <path d="M55 60 Q60 64 65 60" stroke="#1a0a3e" strokeWidth="1.5" fill="none" strokeLinecap="round" />

        {/* Whiskers */}
        <line x1="40" y1="56" x2="30" y2="54" stroke="#e0d0ff" strokeWidth="1" opacity="0.6" />
        <line x1="40" y1="58" x2="30" y2="59" stroke="#e0d0ff" strokeWidth="1" opacity="0.6" />
        <line x1="80" y1="56" x2="90" y2="54" stroke="#e0d0ff" strokeWidth="1" opacity="0.6" />
        <line x1="80" y1="58" x2="90" y2="59" stroke="#e0d0ff" strokeWidth="1" opacity="0.6" />

        {/* Cheek blush */}
        <circle cx="44" cy="56" r="3" fill="#ec4899" opacity="0.3" />
        <circle cx="76" cy="56" r="3" fill="#ec4899" opacity="0.3" />

        {/* Arms */}
        <ellipse cx="32" cy="90" rx="7" ry="10" fill="url(#suitGradient)" transform="rotate(-20 32 90)" />
        <ellipse cx="88" cy="90" rx="7" ry="10" fill="url(#suitGradient)" transform="rotate(20 88 90)" />

        {/* Tiny star in helmet */}
        <g transform="translate(95 30)">
          <path d="M0 -4 L1 -1 L4 -1 L1.5 1 L2.5 4 L0 2 L-2.5 4 L-1.5 1 L-4 -1 L-1 -1 Z" fill="#fbbf24" opacity="0.6" />
        </g>
      </svg>
    </div>
  );
}
