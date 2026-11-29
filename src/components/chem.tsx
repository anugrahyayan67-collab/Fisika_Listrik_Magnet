import React from 'react';
import {C, FONT} from '../theme';
import {Head} from './elec';

// Komponen molekul untuk Bagian 4 (Molekul & larutan). Semua digambar dari geometri nyata (sudut HOH 104,5°).

const HALF = (104.5 / 2) * (Math.PI / 180);

/** Bola atom bergradien dengan kilau; `label` di tengah (opsional). */
export const AtomBall: React.FC<{x: number; y: number; r: number; color: string; label?: string; op?: number; dark?: boolean}> = ({x, y, r, color, label, op = 1, dark = true}) => {
  if (op <= 0.001) return null;
  const id = `atom-${color.replace('#', '')}`;
  return (
    <g opacity={op}>
      <defs>
        <radialGradient id={id} cx="35%" cy="30%" r="78%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="28%" stopColor={color} />
          <stop offset="100%" stopColor={color} stopOpacity="0.6" />
        </radialGradient>
      </defs>
      <circle cx={x + r * 0.12} cy={y + r * 0.16} r={r} fill="#000" opacity={0.25} />
      <circle cx={x} cy={y} r={r} fill={`url(#${id})`} stroke={color} strokeOpacity={0.9} strokeWidth={Math.max(1.5, r * 0.05)} />
      <ellipse cx={x - r * 0.33} cy={y - r * 0.4} rx={r * 0.3} ry={r * 0.17} fill="#fff" opacity={0.55} transform={`rotate(-30 ${x - r * 0.33} ${y - r * 0.4})`} />
      {label ? (
        <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.head} fontWeight={700} fontSize={r * 0.72} fill={dark ? '#0b1022' : '#fff'}>
          {label}
        </text>
      ) : null}
    </g>
  );
};

export const O_COL = '#ff6b6b';
export const H_COL = '#e8eeff';

/** Posisi dua atom H molekul air. `ang` = arah garis bagi (dari O ke titik tengah H–H), `half` = setengah sudut HOH. */
export const waterH = (x: number, y: number, ang: number, s = 1, half = HALF): [[number, number], [number, number]] => {
  const L = 96 * s;
  return [
    [x + L * Math.cos(ang - half), y + L * Math.sin(ang - half)],
    [x + L * Math.cos(ang + half), y + L * Math.sin(ang + half)],
  ];
};

/** Molekul air: O merah, dua H putih, sudut 104,5° (bisa dibuka lewat `half`). */
export const WaterMol: React.FC<{x: number; y: number; ang: number; s?: number; op?: number; half?: number; labels?: boolean}> = ({x, y, ang, s = 1, op = 1, half = HALF, labels}) => {
  if (op <= 0.001) return null;
  const [h1, h2] = waterH(x, y, ang, s, half);
  return (
    <g opacity={op}>
      <line x1={x} y1={y} x2={h1[0]} y2={h1[1]} stroke="#c8cfe6" strokeWidth={12 * s} strokeLinecap="round" />
      <line x1={x} y1={y} x2={h2[0]} y2={h2[1]} stroke="#c8cfe6" strokeWidth={12 * s} strokeLinecap="round" />
      <AtomBall x={h1[0]} y={h1[1]} r={30 * s} color={H_COL} label={labels ? 'H' : undefined} />
      <AtomBall x={h2[0]} y={h2[1]} r={30 * s} color={H_COL} label={labels ? 'H' : undefined} />
      <AtomBall x={x} y={y} r={50 * s} color={O_COL} label={labels ? 'O' : undefined} />
    </g>
  );
};

/** Panah vektor tebal (garis + kepala) dari (x1,y1) ke (x2,y2); panjang nol → tidak digambar. */
export const Vec: React.FC<{x1: number; y1: number; x2: number; y2: number; color: string; w?: number; op?: number; head?: number; dash?: string}> = ({
  x1,
  y1,
  x2,
  y2,
  color,
  w = 6,
  op = 1,
  head = 14,
  dash,
}) => {
  const L = Math.hypot(x2 - x1, y2 - y1);
  if (op <= 0.001 || L < 2) return null;
  const k = Math.min(1, L / (head * 2.2)); // panah pendek: kepala ikut mengecil mulus
  const ux = (x2 - x1) / L;
  const uy = (y2 - y1) / L;
  const ang = (Math.atan2(uy, ux) * 180) / Math.PI;
  return (
    <g opacity={op}>
      <line x1={x1} y1={y1} x2={x2 - ux * head * 0.6 * k} y2={y2 - uy * head * 0.6 * k} stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash} />
      <Head x={x2} y={y2} ang={ang} color={color} s={head * k} />
    </g>
  );
};

/** Teks δ+/δ− kecil dengan garis tepi gelap agar terbaca di atas apa pun. */
export const Delta: React.FC<{x: number; y: number; sign: 1 | -1; op?: number; size?: number}> = ({x, y, sign, op = 1, size = 34}) =>
  op <= 0.001 ? null : (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      dominantBaseline="central"
      fontFamily={FONT.serif}
      fontStyle="italic"
      fontWeight={700}
      fontSize={size}
      fill={sign > 0 ? C.heat : C.pot}
      opacity={op}
      style={{paintOrder: 'stroke', stroke: 'rgba(7,11,24,0.92)', strokeWidth: size * 0.18, strokeLinejoin: 'round'}}
    >
      {sign > 0 ? 'δ+' : 'δ−'}
    </text>
  );
