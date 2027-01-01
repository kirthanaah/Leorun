import React from 'react';
import { CLUB_PALETTES } from '../data/products';
import { ClubId, KitEdition, KitVisual } from '../types';

interface JerseyArtworkProps {
  club: ClubId;
  edition: KitEdition;
  view?: 'front' | 'back';
  printName?: string;
  printNumber?: string;
  customVisual?: KitVisual;
  className?: string;
}

export const JerseyArtwork: React.FC<JerseyArtworkProps> = ({
  club,
  edition,
  view = 'back',
  printName = '',
  printNumber = '',
  customVisual,
  className = '',
}) => {
  const palette = CLUB_PALETTES[club];
  const baseKit = palette.editions[edition];
  const kit: KitVisual = customVisual ?? {
    primary: baseKit.primary,
    secondary: baseKit.secondary,
    trim: baseKit.trim,
    text: baseKit.text,
    pattern: baseKit.pattern,
  };

  const uniqueKey = `${club}-${edition}-${view}-${kit.primary}-${kit.secondary}-${kit.pattern}`.replace(
    /[^a-zA-Z0-9-]/g,
    ''
  );
  const clipId = `jersey-body-${uniqueKey}`;
  const textureId = `jersey-weave-${uniqueKey}`;
  const sanitizedName = printName.trim().toUpperCase().slice(0, 12);
  const sanitizedNumber = printNumber.trim().replace(/[^0-9]/g, '').slice(0, 2);

  return (
    <svg
      viewBox="0 0 400 300"
      className={`w-full h-full select-none ${className}`}
      role="img"
      aria-label={`${palette.label} ${baseKit.label} ${view} preview`}
    >
      <defs>
        <clipPath id={clipId}>
          <path d="M142 36 L108 50 L58 100 L90 132 L114 114 L114 264 C114 269 118 272 123 272 L277 272 C282 272 286 269 286 264 L286 114 L310 132 L342 100 L292 50 L258 36 C242 54 158 54 142 36 Z" />
        </clipPath>

        <pattern id={textureId} width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="0.55" fill="#000000" fillOpacity="0.045" />
          <circle cx="4.5" cy="4.5" r="0.55" fill="#FFFFFF" fillOpacity="0.04" />
        </pattern>

        <linearGradient id={`${clipId}-shade`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.10" />
          <stop offset="18%" stopColor="#000000" stopOpacity="0.0" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.06" />
          <stop offset="82%" stopColor="#000000" stopOpacity="0.0" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.12" />
        </linearGradient>

        <filter id={`${clipId}-drop`} x="-15%" y="-10%" width="130%" height="130%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#111315" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Studio backdrop */}
      <rect width="400" height="300" fill="#EAECE9" />

      <g filter={`url(#${clipId}-drop)`}>
        {/* Base garment */}
        <g clipPath={`url(#${clipId})`}>
          <rect x="40" y="24" width="320" height="260" fill={kit.primary} />

          {kit.pattern === 'stripes' && (
            <g>
              <rect x="114" y="24" width="24" height="260" fill={kit.secondary} />
              <rect x="162" y="24" width="24" height="260" fill={kit.secondary} />
              <rect x="214" y="24" width="24" height="260" fill={kit.secondary} />
              <rect x="262" y="24" width="24" height="260" fill={kit.secondary} />
            </g>
          )}

          {kit.pattern === 'split' && <rect x="200" y="24" width="160" height="260" fill={kit.secondary} />}

          {kit.pattern === 'pinstripe' && (
            <g opacity="0.32">
              {[128, 152, 176, 200, 224, 248, 272].map((x) => (
                <rect key={x} x={x} y="24" width="1.8" height="260" fill={kit.trim} />
              ))}
            </g>
          )}

          {kit.pattern === 'sash' && (
            <polygon points="88,24 148,24 316,284 256,284" fill={kit.secondary} fillOpacity="0.92" />
          )}

          {kit.pattern === 'hoops' && (
            <g>
              <rect x="40" y="88" width="320" height="24" fill={kit.secondary} />
              <rect x="40" y="140" width="320" height="24" fill={kit.secondary} />
              <rect x="40" y="192" width="320" height="24" fill={kit.secondary} />
              <rect x="40" y="244" width="320" height="16" fill={kit.secondary} />
            </g>
          )}

          {/* Subtle breathable weave */}
          <rect x="40" y="24" width="320" height="260" fill={`url(#${textureId})`} />

          {/* Natural studio fold lighting */}
          <rect x="40" y="24" width="320" height="260" fill={`url(#${clipId}-shade)`} />

          {/* Shoulder seam lines */}
          <line x1="114" y1="50" x2="114" y2="114" stroke={kit.trim} strokeOpacity="0.25" strokeWidth="1" />
          <line x1="286" y1="50" x2="286" y2="114" stroke={kit.trim} strokeOpacity="0.25" strokeWidth="1" />

          {/* Sleeve cuff trim */}
          <path d="M58 98 L92 132 L98 126 L64 92 Z" fill={kit.trim} />
          <path d="M342 98 L308 132 L302 126 L336 92 Z" fill={kit.trim} />

          {/* Collar trim */}
          {view === 'front' ? (
            <path d="M142 36 Q200 72 258 36 L252 44 Q200 84 148 44 Z" fill={kit.trim} />
          ) : (
            <path d="M144 36 Q200 54 256 36 L252 43 Q200 62 148 43 Z" fill={kit.trim} />
          )}

          {/* Subtle woven hem stitch */}
          <line x1="114" y1="264" x2="286" y2="264" stroke={kit.trim} strokeOpacity="0.35" strokeWidth="1.5" />

          {/* Club monogram tag on front or back collar */}
          {view === 'front' ? (
            <g>
              <rect x="226" y="88" width="26" height="28" rx="3" fill={kit.trim} fillOpacity="0.92" />
              <text
                x="239"
                y="106"
                textAnchor="middle"
                fill={kit.trim.toUpperCase() === '#16181B' || kit.trim.toUpperCase() === '#111315' ? '#FFFFFF' : '#111315'}
                fontSize="8"
                fontWeight="700"
                fontFamily="DM Sans, sans-serif"
                letterSpacing="0.06em"
              >
                {palette.shortLabel}
              </text>
              <text
                x="154"
                y="104"
                textAnchor="middle"
                fill={kit.trim}
                fontSize="7"
                fontWeight="600"
                fontFamily="Cormorant Garamond, serif"
                letterSpacing="0.16em"
              >
                LEORUN
              </text>
            </g>
          ) : (
            <g>
              {(kit.pattern === 'stripes' || kit.pattern === 'hoops' || kit.pattern === 'sash') &&
                (sanitizedName || sanitizedNumber) && (
                  <rect x="138" y="88" width="124" height="136" fill={kit.primary} fillOpacity="0.94" rx="2" />
                )}

              <text
                x="200"
                y="68"
                textAnchor="middle"
                fill={kit.text}
                fillOpacity="0.55"
                fontSize="7"
                fontWeight="600"
                fontFamily="DM Sans, sans-serif"
                letterSpacing="0.22em"
              >
                {palette.shortLabel}
              </text>

              {sanitizedName && (
                <text
                  x="200"
                  y="112"
                  textAnchor="middle"
                  fill={kit.text}
                  fontSize={sanitizedName.length > 9 ? '15' : '18'}
                  fontWeight="700"
                  fontFamily="DM Sans, sans-serif"
                  letterSpacing="0.14em"
                >
                  {sanitizedName}
                </text>
              )}

              {sanitizedNumber && (
                <text
                  x="200"
                  y="206"
                  textAnchor="middle"
                  fill={kit.text}
                  fontSize="94"
                  fontWeight="700"
                  fontFamily="Cormorant Garamond, Georgia, serif"
                  letterSpacing="-0.02em"
                >
                  {sanitizedNumber}
                </text>
              )}
            </g>
          )}
        </g>

        {/* Crisp inner neck opening shadow */}
        <path
          d={view === 'front' ? 'M142 36 Q200 66 258 36' : 'M144 36 Q200 50 256 36'}
          fill="none"
          stroke="#111315"
          strokeOpacity="0.18"
          strokeWidth="1.5"
        />
      </g>
    </svg>
  );
};
