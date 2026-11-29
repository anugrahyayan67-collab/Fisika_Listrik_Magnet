import React from 'react';
import {interpolateColors} from 'remotion';
import {EASE_IN_OUT, ramp, smoothPath} from '../anim';
import {C, FONT} from '../theme';
import {Card, Glow, pointAlong} from './primitives';

// Komponen bersama video Listrik: muatan, garis medan (dihitung dari Coulomb), rangkaian, langkah hitung.

export type P = [number, number];

/** Kartu/elemen yang muncul di a dan sudah hilang sebelum b (tanpa tumpang tindih dengan penggantinya). */
export const slot = (t: number, a: number, b: number, fi = 0.5, fo = 0.45) =>
  Math.min(ramp(t, a, a + fi), 1 - ramp(t, b - fo, b, EASE_IN_OUT));

export const Head: React.FC<{x: number; y: number; ang: number; color: string; s?: number; op?: number}> = ({x, y, ang, color, s = 11, op = 1}) => (
  <path d={`M${s},0 L${-s * 0.8},${-s * 0.75} L${-s * 0.35},0 L${-s * 0.8},${s * 0.75} Z`} fill={color} opacity={op} transform={`translate(${x},${y}) rotate(${ang})`} />
);

/** Muatan titik: merah (+) atau biru (−), berdenyut halus, dengan cahaya. */
/** Gradasi bersama (dipasang sekali oleh tiap komponen yang memakainya; id sama, isi sama). */
const SphereDefs: React.FC = () => (
  <defs>
    <radialGradient id="q-pos" cx="35%" cy="30%" r="75%">
      <stop offset="0%" stopColor="#ffd6dc" />
      <stop offset="28%" stopColor="#ff7088" />
      <stop offset="70%" stopColor="#e2334f" />
      <stop offset="100%" stopColor="#7a0f25" />
    </radialGradient>
    <radialGradient id="q-neg" cx="35%" cy="30%" r="75%">
      <stop offset="0%" stopColor="#dff0ff" />
      <stop offset="28%" stopColor="#6fb9ff" />
      <stop offset="70%" stopColor="#2f7fe0" />
      <stop offset="100%" stopColor="#0c2f6e" />
    </radialGradient>
    <radialGradient id="q-neu" cx="35%" cy="30%" r="75%">
      <stop offset="0%" stopColor="#eef1fb" />
      <stop offset="40%" stopColor="#9aa4c4" />
      <stop offset="100%" stopColor="#3c4566" />
    </radialGradient>
    <radialGradient id="q-rim" cx="50%" cy="50%" r="50%">
      <stop offset="78%" stopColor="#fff" stopOpacity="0" />
      <stop offset="100%" stopColor="#fff" stopOpacity="0.55" />
    </radialGradient>
  </defs>
);

/** Muatan titik bervolume: bola bergradasi (merah +, biru −), kilau, cahaya tepi, pendar halus. */
export const Charge: React.FC<{x: number; y: number; r?: number; sign: 1 | -1 | 0; op?: number; t: number; glow?: boolean}> = ({x, y, r = 30, sign, op = 1, t, glow = true}) => {
  if (op <= 0.001) return null;
  const b = 1 + 0.035 * Math.sin(t * 2.2 + x * 0.01 + y * 0.007);
  const R = r * b;
  const fill = sign > 0 ? 'url(#q-pos)' : sign < 0 ? 'url(#q-neg)' : 'url(#q-neu)';
  const halo = sign > 0 ? '#ff4f64' : '#4da8ff';
  return (
    <g opacity={op}>
      <SphereDefs />
      {glow && sign !== 0 ? (
        <>
          <Glow x={x} y={y} r={r * 3.4} color={sign > 0 ? 'heat' : 'pot'} />
          <circle cx={x} cy={y} r={R * 1.35} fill="none" stroke={halo} strokeOpacity={0.18 + 0.08 * Math.sin(t * 3 + x)} strokeWidth={R * 0.25} />
        </>
      ) : null}
      <ellipse cx={x + R * 0.12} cy={y + R * 0.95} rx={R * 0.8} ry={R * 0.18} fill="#000" opacity={0.18} />
      <circle cx={x} cy={y} r={R} fill={fill} />
      <circle cx={x} cy={y} r={R} fill="url(#q-rim)" />
      <ellipse cx={x - R * 0.33} cy={y - R * 0.4} rx={R * 0.32} ry={R * 0.2} fill="#fff" opacity={0.55} transform={`rotate(-30 ${x - R * 0.33} ${y - R * 0.4})`} />
      {sign !== 0 ? <line x1={x - R * 0.42} y1={y} x2={x + R * 0.42} y2={y} stroke="#fff" strokeWidth={R * 0.16} strokeLinecap="round" /> : null}
      {sign > 0 ? <line x1={x} y1={y - R * 0.42} x2={x} y2={y + R * 0.42} stroke="#fff" strokeWidth={R * 0.16} strokeLinecap="round" /> : null}
    </g>
  );
};

/** Ion berlabel (Na⁺ hijau, Cl⁻ ungu, dsb.). */
export const Ion: React.FC<{x: number; y: number; r?: number; label: string; color: string; op?: number; t: number}> = ({x, y, r = 30, label, color, op = 1, t}) => {
  if (op <= 0.001) return null;
  const id = `ion-${color.replace('#', '')}`;
  return (
    <g opacity={op}>
      <defs>
        <radialGradient id={id} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="30%" stopColor={color} />
          <stop offset="100%" stopColor={color} stopOpacity="0.55" />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r * 2.1} fill={color} opacity={0.07 + 0.03 * Math.sin(t * 2 + x)} />
      <circle cx={x} cy={y} r={r} fill={`url(#${id})`} stroke={color} strokeOpacity={0.9} strokeWidth={2} />
      <ellipse cx={x - r * 0.33} cy={y - r * 0.4} rx={r * 0.3} ry={r * 0.18} fill="#fff" opacity={0.5} transform={`rotate(-30 ${x - r * 0.33} ${y - r * 0.4})`} />
      <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.head} fontWeight={700} fontSize={r * 0.78} fill="#0b1022">
        {label}
      </text>
    </g>
  );
};

export type Q = {p: P; q: number};

/** Medan listrik (satuan bebas) dari kumpulan muatan titik. */
export const efield = (qs: Q[], x: number, y: number): P => {
  let ex = 0;
  let ey = 0;
  for (const c of qs) {
    const dx = x - c.p[0];
    const dy = y - c.p[1];
    const r2 = dx * dx + dy * dy + 1;
    const r3 = r2 * Math.sqrt(r2);
    ex += (c.q * dx) / r3;
    ey += (c.q * dy) / r3;
  }
  return [ex, ey];
};

/** Lintasan garis medan dari muatan positif (integrasi RK2), berhenti di muatan negatif atau di luar kotak. */
export const traceLine = (qs: Q[], from: P, ang: number, r0 = 30, box = [60, 1860, 120, 960], dir = 1): P[] => {
  let x = from[0] + r0 * Math.cos(ang);
  let y = from[1] + r0 * Math.sin(ang);
  const pts: P[] = [[x, y]];
  const h = 4;
  for (let i = 0; i < 1500; i++) {
    const [e1x, e1y] = efield(qs, x, y);
    const m1 = Math.hypot(e1x, e1y) || 1;
    const [e2x, e2y] = efield(qs, x + (0.5 * h * dir * e1x) / m1, y + (0.5 * h * dir * e1y) / m1);
    const m2 = Math.hypot(e2x, e2y) || 1;
    x += (h * dir * e2x) / m2;
    y += (h * dir * e2y) / m2;
    if (qs.some((c) => c.q * dir < 0 && Math.hypot(x - c.p[0], y - c.p[1]) < r0)) {
      pts.push([x, y]);
      break;
    }
    if (i % 4 === 3) pts.push([x, y]);
    if (x < box[0] || x > box[1] || y < box[2] || y > box[3]) break;
  }
  return pts;
};

/** Garis medan siap gambar: path halus + posisi kepala panah. */
export const fieldLines = (qs: Q[], src: number, n: number, opts: {r0?: number; box?: number[]; off?: number; dir?: number} = {}) => {
  const c = qs[src];
  return Array.from({length: n}, (_, i) => {
    const pts = traceLine(qs, c.p, (2 * Math.PI * (i + (opts.off ?? 0.5))) / n, opts.r0 ?? 30, opts.box, opts.dir ?? 1);
    return {pts, d: smoothPath(pts)};
  });
};

/** Gambar garis medan: tumbuh (p), dengan kepala panah dan butir cahaya yang mengalir searah medan. */
export const FieldLines: React.FC<{lines: {pts: P[]; d: string}[]; p: number; t: number; color?: string; op?: number; width?: number; flow?: boolean; rev?: boolean}> = ({
  lines,
  p,
  t,
  color = C.force,
  op = 1,
  width = 2.6,
  flow = true,
  rev = false,
}) =>
  op <= 0.001 ? null : (
    <g opacity={op}>
      {lines.map((l, i) => {
        if (l.pts.length < 3) return null;
        const a = pointAlong(l.pts, rev ? 0.56 : 0.44);
        const b = pointAlong(l.pts, rev ? 0.54 : 0.46);
        const ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
        const ph = (((t * 0.22 + i * 0.137) % 1) + 1) % 1;
        const u = rev ? 1 - ph : ph;
        const m = pointAlong(l.pts, u);
        const fade = Math.min(1, ph * 6) * (1 - ph);
        return (
          <g key={i}>
            <path d={l.d} fill="none" stroke={color} strokeWidth={width * 4} strokeOpacity={0.1} pathLength={100} strokeDasharray="100 100" strokeDashoffset={100 * (1 - p)} strokeLinecap="round" />
            <path d={l.d} fill="none" stroke={color} strokeWidth={width} strokeOpacity={0.78} pathLength={100} strokeDasharray="100 100" strokeDashoffset={100 * (1 - p)} strokeLinecap="round" />
            {p > 0.5 ? <Head x={a[0]} y={a[1]} ang={ang} color={color} s={9} op={Math.min(1, (p - 0.5) * 3)} /> : null}
            {flow && p > 0.9 ? <circle cx={m[0]} cy={m[1]} r={4} fill="#fff" opacity={0.75 * fade} /> : null}
          </g>
        );
      })}
    </g>
  );

const lenOf = (pts: P[]) => pts.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]), 0);
export const dOf = (pts: P[]) => pts.map((q, i) => `${i ? 'L' : 'M'}${q[0]},${q[1]}`).join(' ');

/** Butir pembawa muatan sepanjang ruas. `dist` = jarak tempuh (px); memudar di ujung ruas agar tidak meloncat. */
export const Flow: React.FC<{pts: P[]; dist: number; op?: number; seed?: number; color?: string; gap?: number; r?: number}> = ({pts, dist, op = 1, seed = 0, color = C.cyan, gap = 38, r = 4.4}) => {
  const L = lenOf(pts);
  const n = Math.max(1, Math.floor(L / gap));
  const g = L / n;
  if (op <= 0.001) return null;
  return (
    <g opacity={op}>
      {Array.from({length: n}, (_, k) => {
        const s = (((k * g + dist + seed * 13) % L) + L) % L;
        const [x, y] = pointAlong(pts, s / L);
        const f = Math.min(1, s / 14, (L - s) / 14);
        return (
          <g key={k} opacity={f}>
            <circle cx={x} cy={y} r={r * 2.4} fill={color} opacity={0.18} />
            <circle cx={x} cy={y} r={r} fill={color} />
            <circle cx={x} cy={y} r={r * 0.4} fill="#fff" />
          </g>
        );
      })}
    </g>
  );
};

/** Kawat (garis tebal berpendar halus). */
export const Wire: React.FC<{pts: P[]; op?: number; color?: string}> = ({pts, op = 1, color = '#7f8bb8'}) => (
  <g opacity={op}>
    <path d={dOf(pts)} fill="none" stroke={color} strokeOpacity={0.25} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" />
    <path d={dOf(pts)} fill="none" stroke={color} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />
  </g>
);

export const Bulb: React.FC<{x: number; y: number; b: number; r?: number}> = ({x, y, b, r = 34}) => (
  <g>
    <Glow x={x} y={y} r={r * (2.4 + 3.2 * b)} color="gold" opacity={Math.min(1, b * 1.4)} />
    <circle cx={x} cy={y} r={r} fill="#1b2550" stroke="#c8cfe6" strokeWidth={3} />
    <circle cx={x} cy={y} r={r} fill={C.gold} opacity={0.85 * b} />
    <path
      d={`M${x - r * 0.42},${y + r * 0.5} L${x - r * 0.42},${y} Q${x - r * 0.21},${y - r * 0.55} ${x},${y} Q${x + r * 0.21},${y - r * 0.55} ${x + r * 0.42},${y} L${x + r * 0.42},${y + r * 0.5}`}
      fill="none"
      stroke="#fff"
      strokeWidth={2.6}
      opacity={0.45 + 0.55 * b}
    />
  </g>
);

/** Simbol baterai (dua garis, panjang = +) dengan label opsional; vertikal bila rot = 90. */
export const BatterySym: React.FC<{x: number; y: number; rot?: number; label?: string; op?: number}> = ({x, y, rot = 0, label, op = 1}) => (
  <g opacity={op} transform={`translate(${x},${y}) rotate(${rot})`}>
    <rect x={-24} y={-40} width={48} height={80} fill={C.bg} />
    <line x1={-10} y1={-38} x2={-10} y2={38} stroke={C.heat} strokeWidth={6} strokeLinecap="round" />
    <line x1={10} y1={-20} x2={10} y2={20} stroke={C.pot} strokeWidth={9} strokeLinecap="round" />
    <text x={-26} y={-44} textAnchor="middle" fontFamily={FONT.head} fontWeight={700} fontSize={24} fill={C.heat} transform={`rotate(${-rot},-26,-44)`}>
      +
    </text>
    {label ? (
      <text x={0} y={66} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontWeight={600} fontSize={24} fill={C.ink} transform={`rotate(${-rot},0,66)`}>
        {label}
      </text>
    ) : null}
  </g>
);

/** Simbol resistor zig-zag; panjang 120 px berpusat di (x, y); berpendar bila panas (h 0..1). */
export const Resistor: React.FC<{x: number; y: number; rot?: number; label?: string; h?: number; op?: number; len?: number}> = ({x, y, rot = 0, label, h = 0, op = 1, len = 120}) => {
  const n = 6;
  const zig = Array.from({length: n + 1}, (_, k) => `${k ? 'L' : 'M'}${-len / 2 + (len * k) / n},${k === 0 || k === n ? 0 : k % 2 ? -16 : 16}`).join(' ');
  return (
    <g opacity={op} transform={`translate(${x},${y}) rotate(${rot})`}>
      <rect x={-len / 2 - 4} y={-24} width={len + 8} height={48} fill={C.bg} />
      {h > 0.01 ? <path d={zig} fill="none" stroke={C.press} strokeOpacity={0.3 * h} strokeWidth={18} strokeLinejoin="round" /> : null}
      <path d={zig} fill="none" stroke={h > 0.01 ? C.press : '#c8cfe6'} strokeWidth={4.5} strokeLinejoin="round" strokeLinecap="round" />
      {label ? (
        <text x={0} y={-42} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontWeight={600} fontSize={24} fill={C.ink} transform={`rotate(${-rot},0,-42)`}>
          {label}
        </text>
      ) : null}
    </g>
  );
};

/** Simbol kapasitor (dua pelat) berpusat di (x, y). */
export const CapSym: React.FC<{x: number; y: number; rot?: number; label?: string; op?: number; q?: number}> = ({x, y, rot = 0, label, op = 1, q = 0}) => (
  <g opacity={op} transform={`translate(${x},${y}) rotate(${rot})`}>
    <rect x={-18} y={-40} width={36} height={80} fill={C.bg} />
    <line x1={-10} y1={-34} x2={-10} y2={34} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
    <line x1={10} y1={-34} x2={10} y2={34} stroke={C.gold} strokeWidth={6} strokeLinecap="round" />
    {q > 0.01 ? <rect x={-6} y={-30} width={12} height={60} fill={C.force} opacity={0.25 * q} /> : null}
    {label ? (
      <text x={0} y={-58} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontWeight={600} fontSize={24} fill={C.ink} transform={`rotate(${-rot},0,-58)`}>
        {label}
      </text>
    ) : null}
  </g>
);

/** Pelat sejajar mendatar (atas +, bawah −) dengan garis medan seragam yang mengalir ke bawah. */
export const Plates: React.FC<{x: number; y1: number; y2: number; w: number; t: number; op?: number; field?: number; n?: number; signs?: boolean}> = ({x, y1, y2, w, t, op = 1, field = 1, n = 9, signs = true}) =>
  op <= 0.001 ? null : (
    <g opacity={op}>
      <rect x={x - w / 2} y={y1 - 14} width={w} height={14} rx={4} fill={C.heat} opacity={0.85} />
      <rect x={x - w / 2} y={y2} width={w} height={14} rx={4} fill={C.pot} opacity={0.85} />
      {signs
        ? Array.from({length: n}, (_, k) => {
            const xx = x - w / 2 + (w * (k + 0.5)) / n;
            return (
              <g key={k}>
                <text x={xx} y={y1 - 30} textAnchor="middle" fontFamily={FONT.head} fontWeight={700} fontSize={24} fill={C.heat}>
                  +
                </text>
                <text x={xx} y={y2 + 42} textAnchor="middle" fontFamily={FONT.head} fontWeight={700} fontSize={26} fill={C.pot}>
                  −
                </text>
              </g>
            );
          })
        : null}
      {field > 0.01
        ? Array.from({length: n}, (_, k) => {
            const xx = x - w / 2 + (w * (k + 0.5)) / n;
            const ph = (((t * 0.35 + k * 0.17) % 1) + 1) % 1;
            const yy = y1 + 8 + (y2 - y1 - 16) * ph;
            return (
              <g key={`f${k}`} opacity={field}>
                <line x1={xx} y1={y1 + 6} x2={xx} y2={y2 - 6} stroke={C.force} strokeOpacity={0.4} strokeWidth={2.4} />
                <Head x={xx} y={(y1 + y2) / 2} ang={90} color={C.force} s={9} />
                <circle cx={xx} cy={yy} r={3.5} fill="#fff" opacity={0.7 * Math.min(1, ph * 6) * (1 - ph)} />
              </g>
            );
          })
        : null}
    </g>
  );

/** Pil teks kecil di SVG. */
export const Tag: React.FC<{x: number; y: number; text: string; color: string; op?: number; size?: number}> = ({x, y, text, color, op = 1, size = 24}) =>
  op <= 0.001 ? null : (
    <g opacity={op}>
      <rect x={x - (text.length * size * 0.31 + 14)} y={y - size * 0.7} width={text.length * size * 0.62 + 28} height={size * 1.4} rx={size * 0.7} fill="#0a1022" stroke={color} strokeWidth={2} />
      <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontSize={size} fontWeight={600} fill={color}>
        {text}
      </text>
    </g>
  );

/**
 * Kartu langkah hitung (HTML, di luar Stage): baris-baris muncul berurutan pada waktu masing-masing,
 * baris terakhir yang muncul disorot. `op` = opasitas keseluruhan kartu.
 */
/** Warna hex → rgba dengan alfa. */
const alpha = (c: string, a: number) => {
  const h = c.replace('#', '');
  if (h.length !== 6) return c;
  return `rgba(${parseInt(h.slice(0, 2), 16)},${parseInt(h.slice(2, 4), 16)},${parseInt(h.slice(4, 6), 16)},${a})`;
};

/** Pisahkan awalan teks "label: …" dari isi rumus, agar label tampil di kolom kiri dan rumus sejajar. */
const splitLabel = (node: React.ReactNode, label?: React.ReactNode): {label: React.ReactNode; body: React.ReactNode} => {
  if (label !== undefined) return {label, body: node};
  if (React.isValidElement(node) && node.type === React.Fragment) {
    const kids = React.Children.toArray((node.props as {children?: React.ReactNode}).children);
    if (typeof kids[0] === 'string') {
      const m = kids[0].match(/^([^=≈:<>]{2,26}):\s+([\s\S]*)$/);
      if (m) return {label: m[1], body: <>{m[2]}{kids.slice(1)}</>};
    }
  }
  return {label: null, body: node};
};

export const Steps: React.FC<{
  x: number;
  y: number;
  t: number;
  op: number;
  rows: {at: number; node: React.ReactNode; hl?: boolean; label?: React.ReactNode}[];
  accent?: string;
  title?: React.ReactNode;
  size?: number;
  width?: number;
  anchor?: 'center' | 'left' | 'right';
}> = ({x, y, t, op, rows, accent = C.cyan, title, size = 34, width, anchor = 'center'}) => {
  const first = rows.length ? ramp(t, rows[0].at - 0.4, rows[0].at + 0.2) : 1;
  if (op * first <= 0.001) return null;
  const parts = rows.map((r) => splitLabel(r.node, r.label));
  const hasLabel = parts.some((q) => q.label);
  return (
    <Card x={x} y={y} opacity={op * first} accent={accent} anchor={anchor} style={{padding: '24px 30px 24px', minWidth: width}}>
      {title ? <div style={{fontFamily: FONT.mono, fontSize: 21, color: accent, letterSpacing: 2, marginBottom: 14, paddingLeft: 14, textTransform: 'uppercase'}}>{title}</div> : null}
      <div style={{display: 'grid', gridTemplateColumns: hasLabel ? 'auto auto' : 'auto', rowGap: 8}}>
        {rows.map((r, i) => {
          const p = ramp(t, r.at - 0.15, r.at + 0.45);
          const next = rows[i + 1];
          // baris yang sedang dibahas berganti warna teks (aksen); baris lama tetap putih terang, tidak dipudarkan
          const live = p * (next ? 1 - ramp(t, next.at - 0.1, next.at + 0.4) : 1);
          const {label, body} = parts[i];
          return (
            <div
              key={i}
              style={{
                display: 'grid',
                gridColumn: '1 / -1',
                gridTemplateColumns: 'subgrid',
                alignItems: 'center',
                columnGap: 18,
                padding: '8px 14px',
                opacity: p,
                transform: `translateY(${(1 - p) * 10}px)`,
              }}
            >
              {hasLabel ? (
                <div style={{fontFamily: FONT.sans, fontSize: size * 0.74, color: '#9fb0d8', textAlign: 'right', whiteSpace: 'nowrap'}}>{label}</div>
              ) : null}
              <div
                style={{
                  fontFamily: FONT.serif,
                  fontSize: size,
                  lineHeight: 1.3,
                  whiteSpace: 'nowrap',
                  fontWeight: r.hl ? 600 : 400,
                  color: interpolateColors(live, [0, 1], [C.ink, accent]),
                  textShadow: `0 0 ${10 * live}px ${alpha(accent, 0.55)}`,
                }}
              >
                {body}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};

/** Format angka ilmiah dengan koma desimal: sci(8.99e9) → "8,99 × 10⁹". */
const SUP: Record<string, string> = {'-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹'};
export const sci = (v: number, d = 2) => {
  if (v === 0) return '0';
  const e = Math.floor(Math.log10(Math.abs(v)));
  const m = v / 10 ** e;
  const ms = m.toFixed(d).replace('.', ',');
  return `${ms} × 10${String(e)
    .split('')
    .map((c) => SUP[c])
    .join('')}`;
};
export const dec = (v: number, d = 2) => v.toFixed(d).replace('.', ',');

/**
 * Papan catatan (HTML, di luar Stage) di sisi kanan: butir-butir muncul berurutan dan TETAP tampil
 * (butir lama diredupkan sedikit), sehingga layar terus terisi sepanjang adegan.
 */
export const Board: React.FC<{
  t: number;
  op: number;
  items: {at: number; node: React.ReactNode; color?: string}[];
  title?: React.ReactNode;
  accent?: string;
  x?: number;
  y?: number;
  width?: number;
  size?: number;
}> = ({t, op, items, title, accent = C.cyan, x = 1490, y = 500, width = 640, size = 28}) => {
  const first = items.length ? ramp(t, items[0].at - 0.5, items[0].at + 0.1) : 1;
  if (op * first <= 0.001) return null;
  return (
    <Card x={x} y={y} opacity={op * first} accent={accent} style={{padding: '22px 30px', width}}>
      {title ? <div style={{fontFamily: FONT.mono, fontSize: 21, color: accent, letterSpacing: 2, marginBottom: 12, textTransform: 'uppercase'}}>{title}</div> : null}
      {items.map((it, i) => {
        const p = ramp(t, it.at - 0.15, it.at + 0.45);
        const next = items[i + 1];
        const live = p * (next ? 1 - ramp(t, next.at - 0.1, next.at + 0.4) : 1);
        const col = it.color ?? C.ink;
        return (
          <div
            key={i}
            style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: 14,
              fontFamily: FONT.sans,
              fontSize: size,
              lineHeight: 1.35,
              margin: '4px 0',
              padding: '5px 0',
              opacity: p,
              transform: `translateX(${(1 - p) * 18}px)`,
            }}
          >
            <span style={{width: 12, height: 12, borderRadius: 6, background: col, flex: 'none', transform: 'translateY(-3px)', boxShadow: `0 0 ${4 + 8 * live}px ${col}`}} />
            <span style={{color: interpolateColors(live, [0, 1], [C.ink, col === C.ink ? accent : col])}}>{it.node}</span>
          </div>
        );
      })}
    </Card>
  );
};

export type PlanNode = {id: string; label: string; value?: string; x: number; y: number; ask: number; solve?: number; given?: boolean; w?: number};

/**
 * Peta berpikir untuk contoh soal (SVG, di dalam Stage). Fase mundur: kotak muncul pada `ask` dengan tanda "?"
 * (atau langsung bernilai bila `given`), panah dari kotak kebutuhan ke kotak yang membutuhkannya. Fase maju:
 * pada `solve`, denyut cahaya mengalir sepanjang panah masuk dan kotak terisi nilainya.
 */
export const Plan: React.FC<{t: number; op: number; nodes: PlanNode[]; edges: [string, string][]; accent?: string; title?: string; tx?: number; ty?: number}> = ({
  t,
  op,
  nodes,
  edges,
  accent = C.gold,
  title,
  tx = 0,
  ty = 0,
}) => {
  if (op <= 0.001) return null;
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const H = 72;
  return (
    <g opacity={op} transform={`translate(${tx} ${ty})`}>
      {title ? (
        <text x={nodes.reduce((a, n) => Math.min(a, n.x - (n.w ?? 170) / 2), 1e9)} y={nodes.reduce((a, n) => Math.min(a, n.y), 1e9) - 52} fontFamily={FONT.mono} fontSize={20} letterSpacing={2} fill={accent}>
          {title}
        </text>
      ) : null}
      {edges.map(([from, to], i) => {
        const a = byId[from];
        const b = byId[to];
        if (!a || !b) return null;
        const p = ramp(t, Math.max(a.ask, b.ask) - 0.1, Math.max(a.ask, b.ask) + 0.5);
        if (p <= 0.001) return null;
        const y1 = a.y - H / 2;
        const y2 = b.y + H / 2;
        const d = `M${a.x},${y1} C${a.x},${(y1 + y2) / 2} ${b.x},${(y1 + y2) / 2} ${b.x},${y2 + 8}`;
        const ph = b.solve !== undefined ? (t - (b.solve - 0.7)) / 0.7 : -1;
        return (
          <g key={i} opacity={p}>
            <path d={d} fill="none" stroke={C.muted} strokeWidth={2.5} strokeDasharray="5 6" />
            <Head x={b.x} y={y2 + 6} ang={-90} color={C.muted} s={8} />
            {ph > 0 && ph < 1 ? (
              <circle cx={mixN(a.x, b.x, ph)} cy={mixN(y1, y2, ph)} r={7} fill={accent} opacity={Math.sin(Math.PI * ph)} />
            ) : null}
          </g>
        );
      })}
      {nodes.map((n) => {
        const p = ramp(t, n.ask - 0.15, n.ask + 0.45);
        if (p <= 0.001) return null;
        const solved = n.given ? 1 : n.solve !== undefined ? ramp(t, n.solve - 0.1, n.solve + 0.5) : 0;
        const w = Math.max(n.w ?? 190, 190);
        const flash = n.solve !== undefined ? Math.max(0, 1 - Math.abs(t - n.solve - 0.3) / 0.8) : 0;
        const col = n.given ? C.cyan : solved > 0.5 ? accent : C.kin;
        return (
          <g key={n.id} opacity={p} transform={`translate(${n.x} ${n.y}) scale(${0.9 + 0.1 * p + 0.06 * flash})`}>
            <rect x={-w / 2} y={-H / 2} width={w} height={H} rx={16} fill="rgba(10,16,36,0.92)" stroke={col} strokeWidth={2.5 + 2 * flash} />
            <text x={0} y={-12} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.serif} fontStyle="italic" fontSize={26} fill={C.ink}>
              {n.label}
            </text>
            <text x={0} y={17} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontSize={23} fontWeight={700} fill={col} opacity={1 - solved}>
              ?
            </text>
            {n.value ? (
              <text x={0} y={17} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontSize={23} fontWeight={700} fill={col} opacity={solved}>
                {n.value}
              </text>
            ) : null}
          </g>
        );
      })}
    </g>
  );
};
const mixN = (a: number, b: number, p: number) => a + (b - a) * p;

/** pointAlong yang aman untuk garis kosong dan u di luar 0..1. */
export const pointAlongSafe = (pts: P[], u: number): P => (pts.length < 2 ? [0, 0] : pointAlong(pts, Math.min(1, Math.max(0, u))));
