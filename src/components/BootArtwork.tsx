import React from 'react';
import { BootSurface, BootVisual } from '../types';

interface BootArtworkProps {
  boot: BootVisual;
  label?: string;
  className?: string;
}

const SURFACE_STUDS: Record<BootSurface, { x: number; w: number; h: number }[]> = {
  FG: [
    { x: 112, w: 8, h: 14 },
    { x: 138, w: 8, h: 13 },
    { x: 222, w: 7, h: 12 },
    { x: 248, w: 7, h: 12 },
    { x: 274, w: 7, h: 12 },
    { x: 298, w: 6, h: 11 },
  ],
  AG: [
    { x: 108, w: 7, h: 10 },
    { x: 128, w: 7, h: 10 },
    { x: 148, w: 7, h: 9 },
    { x: 218, w: 6, h: 9 },
    { x: 238, w: 6, h: 9 },
    { x: 258, w: 6, h: 9 },
    { x: 278, w: 6, h: 9 },
    { x: 296, w: 6, h: 8 },
  ],
  SG: [
    { x: 112, w: 9, h: 18 },
    { x: 142, w: 9, h: 17 },
    { x: 228, w: 8, h: 16 },
    { x: 262, w: 8, h: 15 },
    { x: 294, w: 7, h: 14 },
  ],
  TF: [
    { x: 104, w: 6, h: 6 },
    { x: 118, w: 6, h: 6 },
    { x: 132, w: 6, h: 6 },
    { x: 146, w: 6, h: 6 },
    { x: 214, w: 5, h: 5 },
    { x: 228, w: 5, h: 5 },
    { x: 242, w: 5, h: 5 },
    { x: 256, w: 5, h: 5 },
    { x: 270, w: 5, h: 5 },
    { x: 284, w: 5, h: 5 },
    { x: 298, w: 5, h: 5 },
  ],
};

export const BootArtwork: React.FC<BootArtworkProps> = ({ boot, label = 'Football boot', className = '' }) => {
  const safeId = `${boot.upper}-${boot.accent}-${boot.soleplate}-${boot.surface}`.replace(/[^a-zA-Z0-9]/g, '');
  const studs = SURFACE_STUDS[boot.surface];

  return (
    <svg
      viewBox="0 0 400 300"
      className={`w-full h-full select-none ${className}`}
      role="img"
      aria-label={`${label} (${boot.surface})`}
    >
      <defs>
        <linearGradient id={`boot-grad-${safeId}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.14" />
          <stop offset="55%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.22" />
        </linearGradient>
        <filter id={`boot-shadow-${safeId}`} x="-15%" y="-15%" width="130%" height="140%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <clipPath id={`boot-upper-clip-${safeId}`}>
          <path d="M98 118 C100 100 112 96 122 104 C132 114 146 116 160 110 C172 104 182 96 196 104 C214 118 242 136 274 146 C304 156 322 166 322 182 C322 192 312 196 294 196 L104 196 C88 196 80 182 82 166 C84 148 94 134 98 118 Z" />
        </clipPath>
      </defs>

      {/* Studio backdrop */}
      <rect width="400" height="300" fill="#EAECE9" />

      {/* Ground contact shadow */}
      <ellipse
        cx="202"
        cy="218"
        rx="116"
        ry="10"
        fill="#111315"
        fillOpacity="0.14"
        filter={`url(#boot-shadow-${safeId})`}
      />

      {/* Studs */}
      <g>
        {studs.map((stud, idx) => (
          <g key={idx}>
            <path
              d={`M${stud.x} 196 L${stud.x + stud.w} 196 L${stud.x + stud.w - 1.5} ${196 + stud.h} L${stud.x + 1.5} ${196 + stud.h} Z`}
              fill={boot.soleplate}
            />
            {boot.surface === 'SG' && (
              <rect
                x={stud.x + 1.5}
                y={196 + stud.h - 5}
                width={stud.w - 3}
                height="5"
                rx="1"
                fill="#C8CACC"
              />
            )}
          </g>
        ))}
      </g>

      {/* Secondary back boot silhouette for depth */}
      <g opacity="0.22" transform="translate(-14, -14) scale(0.95)">
        <path
          d="M98 118 C100 100 112 96 122 104 C132 114 146 116 160 110 C172 104 182 96 196 104 C214 118 242 136 274 146 C304 156 322 166 322 182 C322 192 312 196 294 196 L104 196 C88 196 80 182 82 166 C84 148 94 134 98 118 Z"
          fill="#111315"
        />
      </g>

      {/* Boot ankle collar */}
      <path
        d="M114 106 C118 86 132 82 140 94 C150 106 166 106 184 96 C190 92 196 98 198 106 L160 120 L114 116 Z"
        fill={boot.collar}
      />

      {/* Boot upper */}
      <g clipPath={`url(#boot-upper-clip-${safeId})`}>
        <rect x="74" y="88" width="256" height="114" fill={boot.upper} />

        {/* Dynamic knit strike panels */}
        <path
          d="M84 176 Q170 156 268 182 L322 178 L322 200 L84 200 Z"
          fill={boot.accent}
          fillOpacity="0.22"
        />

        {/* Heel graphic line */}
        <path
          d="M100 132 Q128 158 148 190"
          fill="none"
          stroke={boot.accent}
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Signature sweeping side accent */}
        <path
          d="M138 152 Q208 168 286 174"
          fill="none"
          stroke={boot.accent}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M150 164 Q212 176 266 182"
          fill="none"
          stroke={boot.accent}
          strokeOpacity="0.6"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Engineered texture ribs */}
        {[200, 214, 228, 242, 256, 270].map((x) => (
          <line
            key={x}
            x1={x}
            y1="138"
            x2={x - 10}
            y2="176"
            stroke="#FFFFFF"
            strokeOpacity="0.16"
            strokeWidth="1.2"
          />
        ))}

        {/* Studio shading */}
        <rect x="74" y="88" width="256" height="114" fill={`url(#boot-grad-${safeId})`} />
      </g>

      {/* Soleplate */}
      <path
        d="M86 188 L318 188 C320 194 312 200 298 200 L102 200 C88 200 84 194 86 188 Z"
        fill={boot.soleplate}
      />

      {/* Laces */}
      <g stroke={boot.collar === boot.upper ? boot.accent : boot.collar} strokeWidth="2.4" strokeLinecap="round">
        <line x1="184" y1="108" x2="196" y2="116" />
        <line x1="196" y1="116" x2="210" y2="124" />
        <line x1="210" y1="124" x2="224" y2="132" />
        <line x1="224" y1="132" x2="238" y2="139" />
      </g>

      {/* Quiet corner surface plate stamp */}
      <text
        x="362"
        y="272"
        textAnchor="end"
        fill="#5B616A"
        fontSize="11"
        fontWeight="600"
        fontFamily="DM Sans, sans-serif"
        letterSpacing="0.08em"
      >
        {boot.surface}
      </text>
    </svg>
  );
};
