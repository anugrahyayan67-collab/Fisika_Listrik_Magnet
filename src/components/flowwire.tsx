import React from 'react';
import {C} from '../theme';

// Komponen arus untuk Bagian 5: kawat bertabung dengan elektron yang hanyut (posisi dari jarak tempuh kumulatif,
// memudar di kedua ujung agar tidak muncul/hilang mendadak) dan ion kisi yang bergetar di tempat.

/** Integral ramp linear 0→1 pada [a, b]: jarak tempuh bila kelajuan naik mulus dari 0 ke 1. */
export const integ = (t: number, a: number, b: number) => {
  if (t <= a) return 0;
  if (t >= b) return (b - a) / 2 + (t - b);
  return ((t - a) * (t - a)) / (2 * (b - a));
};

const mod = (x: number, m: number) => ((x % m) + m) % m;

export const Wire3D: React.FC<{
  x0: number;
  x1: number;
  y: number;
  h?: number;
  dist: number; // jarak tempuh elektron (px), positif = ke kanan
  t: number;
  n?: number;
  ions?: boolean;
  op?: number;
  eColor?: string;
}> = ({x0, x1, y, h = 80, dist, t, n = 34, ions = true, op = 1, eColor = C.pot}) => {
  if (op <= 0.001) return null;
  const L = x1 - x0;
  return (
    <g opacity={op}>
      <defs>
        <linearGradient id="wire3d" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d8a070" stopOpacity="0.55" />
          <stop offset="45%" stopColor="#8a5a35" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#4a2e1a" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <rect x={x0} y={y - h / 2} width={L} height={h} rx={h / 2} fill="url(#wire3d)" stroke="#e0a878" strokeOpacity={0.7} strokeWidth={2.5} />
      <rect x={x0 + h / 2} y={y - h / 2 + 6} width={L - h} height={5} rx={2.5} fill="#fff" opacity={0.18} />
      {ions
        ? Array.from({length: Math.floor(L / 46)}, (_, k) =>
            [-1, 1].map((r) => {
              const x = x0 + 30 + k * 46 + 2 * Math.sin(t * 7 + k * 1.3 + r);
              const yy = y + r * h * 0.22 + 2 * Math.cos(t * 6.3 + k);
              return <circle key={`${k}${r}`} cx={x} cy={yy} r={6} fill={C.heat} opacity={0.35} />;
            }),
          )
        : null}
      {Array.from({length: n}, (_, k) => {
        const base = (k / n) * L + (k % 3) * 9;
        const x = x0 + mod(base + dist, L);
        const fade = Math.min(1, (x - x0) / 40, (x1 - x) / 40);
        const yy = y + h * 0.3 * Math.sin(k * 2.7 + t * 1.6) * 0.9;
        return <circle key={k} cx={x} cy={yy} r={7} fill={eColor} opacity={Math.max(0, fade)} stroke="#cfe6ff" strokeWidth={1.5} />;
      })}
    </g>
  );
};
