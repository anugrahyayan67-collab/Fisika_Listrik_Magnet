import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BRAND} from './brand';
import {C, FONT} from './theme';

// Gambar mini 2K: dipol listrik (+ merah kiri, − biru kanan) dengan garis medan yang dihitung dari hukum Coulomb
// (keluar dari +, masuk ke −), panah kuning; judul "Listrik" + subjudul versi lengkap.

const CX = 2060;
const CY = 720;
const D = 260;
const QS = [
  {x: CX - D, y: CY, q: 1},
  {x: CX + D, y: CY, q: -1},
];
const field = (x: number, y: number): [number, number] => {
  let ex = 0;
  let ey = 0;
  for (const c of QS) {
    const dx = x - c.x;
    const dy = y - c.y;
    const r2 = dx * dx + dy * dy + 1;
    const r3 = r2 * Math.sqrt(r2);
    ex += (c.q * dx) / r3;
    ey += (c.q * dy) / r3;
  }
  const m = Math.hypot(ex, ey) || 1;
  return [ex / m, ey / m];
};
const trace = (a: number): [number, number][] => {
  let x = QS[0].x + 70 * Math.cos(a);
  let y = QS[0].y + 70 * Math.sin(a);
  const pts: [number, number][] = [[x, y]];
  for (let i = 0; i < 900; i++) {
    const [ax, ay] = field(x, y);
    const [bx, by] = field(x + ax * 4, y + ay * 4);
    x += bx * 8;
    y += by * 8;
    pts.push([x, y]);
    if (Math.hypot(x - QS[1].x, y - QS[1].y) < 70) break;
    if (x < 1380 || x > 2560 || y < -40 || y > 1480) break;
  }
  return pts;
};
const LINES = Array.from({length: 16}, (_, k) => trace((k / 16) * Math.PI * 2 + Math.PI / 16));

const Sphere: React.FC<{x: number; y: number; pos: boolean}> = ({x, y, pos}) => {
  const c = pos ? C.heat : C.pot;
  return (
    <g>
      <circle cx={x} cy={y} r={170} fill={c} opacity={0.12} />
      <circle cx={x} cy={y} r={72} fill={c} stroke="#fff" strokeOpacity={0.5} strokeWidth={5} />
      <ellipse cx={x - 22} cy={y - 26} rx={22} ry={13} fill="#fff" opacity={0.45} transform={`rotate(-30 ${x - 22} ${y - 26})`} />
      <line x1={x - 32} y1={y} x2={x + 32} y2={y} stroke="#fff" strokeWidth={12} strokeLinecap="round" />
      {pos ? <line x1={x} y1={y - 32} x2={x} y2={y + 32} stroke="#fff" strokeWidth={12} strokeLinecap="round" /> : null}
    </g>
  );
};

export const Thumbnail: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse 80% 70% at 30% 40%, #20305e 0%, ${C.bg} 70%)`, fontFamily: FONT.head}}>
    <svg width={2560} height={1440} style={{position: 'absolute', inset: 0}}>
      {LINES.map((pts, k) => {
        const mid = pts[Math.floor(pts.length / 2)];
        const nx = pts[Math.min(pts.length - 1, Math.floor(pts.length / 2) + 3)];
        const ang = (Math.atan2(nx[1] - mid[1], nx[0] - mid[0]) * 180) / Math.PI;
        return (
          <g key={k}>
            <path d={pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')} fill="none" stroke={C.force} strokeWidth={6} opacity={0.75} />
            <path d="M -22 -14 L 8 0 L -22 14 Z" fill={C.force} transform={`translate(${mid[0]} ${mid[1]}) rotate(${ang})`} />
          </g>
        );
      })}
      <Sphere x={QS[0].x} y={QS[0].y} pos />
      <Sphere x={QS[1].x} y={QS[1].y} pos={false} />
      <text x={CX + 330} y={CY - 380} textAnchor="middle" fontFamily={FONT.serif} fontStyle="italic" fontWeight={700} fontSize={110} fill={C.force}>
        E
      </text>
    </svg>
    <div style={{position: 'absolute', left: 140, top: 200, color: C.gold, fontSize: 54, letterSpacing: 10, fontWeight: 600}}>{BRAND.series.toUpperCase()}</div>
    <div style={{position: 'absolute', left: 120, top: 290, color: C.ink, fontSize: 300, fontWeight: 700, lineHeight: 1, letterSpacing: -10}}>
      {BRAND.title}
    </div>
    <div style={{position: 'absolute', left: 140, top: 640, color: C.cyan, fontSize: 84, fontWeight: 600}}>Statis & Dinamis</div>
    <div style={{position: 'absolute', left: 140, top: 760, color: C.muted, fontSize: 60, fontWeight: 500}}>versi lengkap · dari dasar sampai kimia</div>
    <div style={{position: 'absolute', left: 140, bottom: 140, color: C.ink, fontSize: 44, letterSpacing: 8, fontWeight: 600}}>
      {BRAND.channel} <span style={{color: C.muted, letterSpacing: 2, fontWeight: 400}}>· {BRAND.tagline}</span>
    </div>
  </AbsoluteFill>
);
