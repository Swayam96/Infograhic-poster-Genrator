import React from 'react';

interface MotifProps {
  color: string;
  size?: number;
}

export function WatchMotif({ color, size = 60 }: MotifProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="38" fill="none" stroke={color} strokeWidth="3" opacity="0.9" />
      <circle cx="50" cy="50" r="30" fill="none" stroke={color} strokeWidth="1.5" opacity="0.5" />
      {/* Watch crown */}
      <rect x="82" y="44" width="10" height="12" rx="2" fill="none" stroke={color} strokeWidth="2" />
      {/* Hour hand */}
      <line x1="50" y1="50" x2="50" y2="28" stroke={color} strokeWidth="3" strokeLinecap="round" />
      {/* Minute hand */}
      <line x1="50" y1="50" x2="68" y2="50" stroke={color} strokeWidth="2" strokeLinecap="round" />
      {/* Center dot */}
      <circle cx="50" cy="50" r="3" fill={color} />
      {/* Hour markers */}
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, i) => {
        const rad = (deg - 90) * Math.PI / 180;
        const x1 = 50 + 33 * Math.cos(rad);
        const y1 = 50 + 33 * Math.sin(rad);
        const x2 = 50 + (i % 3 === 0 ? 27 : 30) * Math.cos(rad);
        const y2 = 50 + (i % 3 === 0 ? 27 : 30) * Math.sin(rad);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={i % 3 === 0 ? 2.5 : 1.5} opacity="0.8" />;
      })}
    </svg>
  );
}

export function CircuitMotif({ color, size = 60 }: MotifProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      {/* Circuit traces */}
      <path d="M10,50 H30 V20 H70 V50 H90" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" opacity="0.9" />
      <path d="M10,70 H40 V80 H60 V70 H90" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      <path d="M50,50 V35" fill="none" stroke={color} strokeWidth="2" opacity="0.8" />
      {/* Component nodes */}
      <circle cx="30" cy="50" r="4" fill={color} />
      <circle cx="70" cy="50" r="4" fill={color} />
      <circle cx="50" cy="20" r="4" fill={color} />
      <circle cx="40" cy="80" r="4" fill={color} />
      <circle cx="60" cy="80" r="4" fill={color} />
      {/* Chip */}
      <rect x="38" y="28" width="24" height="16" rx="2" fill="none" stroke={color} strokeWidth="2" />
      <line x1="42" y1="28" x2="42" y2="44" stroke={color} strokeWidth="1" opacity="0.5" />
      <line x1="50" y1="28" x2="50" y2="44" stroke={color} strokeWidth="1" opacity="0.5" />
      <line x1="58" y1="28" x2="58" y2="44" stroke={color} strokeWidth="1" opacity="0.5" />
    </svg>
  );
}

export function CandleMotif({ color, size = 60 }: MotifProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      {/* Bullish candle 1 */}
      <line x1="20" y1="15" x2="20" y2="85" stroke={color} strokeWidth="1.5" opacity="0.4" />
      <rect x="13" y="30" width="14" height="40" rx="1" fill={color} opacity="0.85" />
      {/* Bullish candle 2 (taller) */}
      <line x1="50" y1="10" x2="50" y2="80" stroke={color} strokeWidth="1.5" opacity="0.4" />
      <rect x="43" y="20" width="14" height="45" rx="1" fill={color} opacity="0.95" />
      {/* Bullish candle 3 */}
      <line x1="80" y1="5" x2="80" y2="75" stroke={color} strokeWidth="1.5" opacity="0.4" />
      <rect x="73" y="12" width="14" height="50" rx="1" fill={color} />
      {/* Arrow up */}
      <path d="M88 8 L80 2 L72 8" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TreeMotif({ color, size = 60 }: MotifProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      {/* Trunk */}
      <rect x="44" y="65" width="12" height="28" rx="3" fill={color} opacity="0.8" />
      {/* Roots */}
      <path d="M44 90 Q30 95 20 92" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      <path d="M56 90 Q70 95 80 92" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
      {/* Canopy layers */}
      <ellipse cx="50" cy="55" rx="28" ry="18" fill={color} opacity="0.3" />
      <ellipse cx="50" cy="42" rx="22" ry="16" fill={color} opacity="0.5" />
      <ellipse cx="50" cy="30" rx="16" ry="14" fill={color} opacity="0.7" />
      <ellipse cx="50" cy="20" rx="10" ry="10" fill={color} opacity="0.9" />
      {/* Aerial roots (banyan) */}
      <path d="M30 55 Q28 65 26 75" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <path d="M70 55 Q72 65 74 75" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

export function FactoryMotif({ color, size = 60 }: MotifProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      {/* Gear large */}
      <circle cx="40" cy="55" r="22" fill="none" stroke={color} strokeWidth="3" />
      <circle cx="40" cy="55" r="10" fill="none" stroke={color} strokeWidth="2.5" />
      {[0,45,90,135,180,225,270,315].map((deg, i) => {
        const rad = deg * Math.PI / 180;
        const x1 = 40 + 20 * Math.cos(rad);
        const y1 = 55 + 20 * Math.sin(rad);
        const x2 = 40 + 26 * Math.cos(rad);
        const y2 = 55 + 26 * Math.sin(rad);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="4" strokeLinecap="square" />;
      })}
      {/* Gear small */}
      <circle cx="72" cy="38" r="14" fill="none" stroke={color} strokeWidth="2.5" />
      <circle cx="72" cy="38" r="6" fill="none" stroke={color} strokeWidth="2" />
      {[0,60,120,180,240,300].map((deg, i) => {
        const rad = deg * Math.PI / 180;
        const x1 = 72 + 12 * Math.cos(rad);
        const y1 = 38 + 12 * Math.sin(rad);
        const x2 = 72 + 17 * Math.cos(rad);
        const y2 = 38 + 17 * Math.sin(rad);
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth="3" strokeLinecap="square" />;
      })}
    </svg>
  );
}

export function BankMotif({ color, size = 60 }: MotifProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      {/* Pediment / roof */}
      <polygon points="50,8 88,28 12,28" fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" />
      {/* Columns */}
      <rect x="20" y="30" width="8" height="48" rx="1" fill={color} opacity="0.8" />
      <rect x="36" y="30" width="8" height="48" rx="1" fill={color} opacity="0.8" />
      <rect x="56" y="30" width="8" height="48" rx="1" fill={color} opacity="0.8" />
      <rect x="72" y="30" width="8" height="48" rx="1" fill={color} opacity="0.8" />
      {/* Base steps */}
      <rect x="10" y="78" width="80" height="5" rx="1" fill={color} opacity="0.9" />
      <rect x="6" y="83" width="88" height="5" rx="1" fill={color} />
      {/* Frieze */}
      <rect x="12" y="28" width="76" height="4" fill={color} opacity="0.6" />
    </svg>
  );
}

export function LeafMotif({ color, size = 60 }: MotifProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      {/* Main leaf */}
      <path d="M50 90 C20 70 10 40 50 10 C90 40 80 70 50 90 Z" fill={color} opacity="0.25" stroke={color} strokeWidth="2" />
      {/* Midrib */}
      <path d="M50 90 C50 70 50 40 50 10" fill="none" stroke={color} strokeWidth="2" opacity="0.8" />
      {/* Veins */}
      <path d="M50 65 Q35 58 28 52" fill="none" stroke={color} strokeWidth="1.5" opacity="0.6" strokeLinecap="round" />
      <path d="M50 65 Q65 58 72 52" fill="none" stroke={color} strokeWidth="1.5" opacity="0.6" strokeLinecap="round" />
      <path d="M50 48 Q36 40 30 34" fill="none" stroke={color} strokeWidth="1.5" opacity="0.6" strokeLinecap="round" />
      <path d="M50 48 Q64 40 70 34" fill="none" stroke={color} strokeWidth="1.5" opacity="0.6" strokeLinecap="round" />
      <path d="M50 33 Q40 26 38 20" fill="none" stroke={color} strokeWidth="1.2" opacity="0.5" strokeLinecap="round" />
      <path d="M50 33 Q60 26 62 20" fill="none" stroke={color} strokeWidth="1.2" opacity="0.5" strokeLinecap="round" />
      {/* Stem */}
      <path d="M50 90 Q45 95 40 95" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function StarMotif({ color, size = 60 }: MotifProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <polygon
        points="50,8 61,35 90,35 68,55 76,83 50,65 24,83 32,55 10,35 39,35"
        fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" opacity="0.9"
      />
      {/* Inner shine lines */}
      <line x1="50" y1="35" x2="50" y2="25" stroke={color} strokeWidth="1.5" opacity="0.5" />
      <line x1="58" y1="55" x2="65" y2="50" stroke={color} strokeWidth="1.5" opacity="0.5" />
      <line x1="42" y1="55" x2="35" y2="50" stroke={color} strokeWidth="1.5" opacity="0.5" />
    </svg>
  );
}

const MOTIF_MAP: Record<string, React.ComponentType<MotifProps>> = {
  watch: WatchMotif,
  circuit: CircuitMotif,
  candle: CandleMotif,
  tree: TreeMotif,
  factory: FactoryMotif,
  bank: BankMotif,
  leaf: LeafMotif,
  star: StarMotif,
};

export function getMotif(key: string): React.ComponentType<MotifProps> {
  const normalized = key?.toLowerCase().trim();
  return MOTIF_MAP[normalized] || StarMotif;
}
