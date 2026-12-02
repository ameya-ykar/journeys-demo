import React from 'react';

// TODO: Renault to supply official logo asset
export const DiamondPlaceholder: React.FC<{
  size?: number;
  className?: string;
  strokeWidth?: number;
}> = ({ size = 20, className = 'text-white', strokeWidth = 2 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <rect
      x="12"
      y="3.5"
      width="12"
      height="12"
      rx="1.5"
      transform="rotate(45 12 3.5)"
      stroke="currentColor"
      strokeWidth={strokeWidth}
    />
  </svg>
);

export const JourneysWordmark: React.FC<{
  className?: string;
  darkText?: boolean;
}> = ({ className = 'text-lg', darkText = false }) => (
  <span
    className={`inline-flex items-baseline font-bold tracking-tight ${
      darkText ? 'text-page-ink' : 'text-text-primary'
    } ${className}`}
  >
    <span className="relative inline-block">
      J
      <span
        className="absolute left-0 right-0 -bottom-0.5 h-[4px] bg-renault-yellow rounded-full"
        aria-hidden="true"
      />
    </span>
    <span>ourneys</span>
  </span>
);

export const ChateauLineArt: React.FC<{
  size?: number;
  className?: string;
}> = ({ size = 56, className = 'text-white' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    {/* Central tower & spire */}
    <path
      d="M32 10L26 20H38L32 10Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M27 20V50H37V20"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Left turret */}
    <path
      d="M16 18L11 26H21L16 18Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M12 26V50H20V26"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Right turret */}
    <path
      d="M48 18L43 26H53L48 18Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M44 26V50H52V26"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    {/* Connecting walls */}
    <path
      d="M20 32H27M37 32H44"
      stroke="currentColor"
      strokeWidth="2"
    />
    {/* Doorway & windows */}
    <path
      d="M30 50V43C30 41.8954 30.8954 41 32 41C33.1046 41 34 41.8954 34 43V50"
      stroke="currentColor"
      strokeWidth="2"
    />
    <line x1="8" y1="50" x2="56" y2="50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const StampBadge: React.FC<{
  ringText: string;
  collected: boolean;
  size?: number;
  highlight?: boolean;
  darkContext?: boolean;
}> = ({ ringText, collected, size = 128, highlight = false, darkContext = true }) => {
  const id = `stamp-path-${ringText.replace(/[^a-zA-Z0-9]/g, '')}-${size}`;
  if (!collected) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`rounded-full border-2 border-dashed flex items-center justify-center ${
          darkContext
            ? 'border-cabin-line bg-cabin-surface/50 text-text-tertiary'
            : 'border-neutral-300 bg-neutral-50 text-neutral-400'
        }`}
      >
        <ChateauLineArt size={Math.round(size * 0.42)} className="opacity-40" />
      </div>
    );
  }

  return (
    <div
      style={{ width: size, height: size }}
      className={`relative rounded-full flex items-center justify-center ${
        highlight ? 'ring-4 ring-renault-yellow/40' : ''
      }`}
    >
      <svg width={size} height={size} viewBox="0 0 140 140" className="block">
        <defs>
          <path
            id={id}
            d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
          />
        </defs>
        {/* Outer yellow ring */}
        <circle cx="70" cy="70" r="66" fill="#000000" stroke="#EFDF00" strokeWidth="6" />
        <circle
          cx="70"
          cy="70"
          r="58"
          fill="none"
          stroke="#EFDF00"
          strokeWidth="1"
          strokeDasharray="3 3"
          opacity="0.7"
        />
        <text
          fill="#EFDF00"
          fontSize="9.2"
          fontWeight="700"
          letterSpacing="2.1"
          fontFamily="Inter, sans-serif"
        >
          <textPath href={`#${id}`} startOffset="50%" textAnchor="middle">
            {ringText}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <ChateauLineArt size={Math.round(size * 0.42)} className="text-white" />
      </div>
    </div>
  );
};
