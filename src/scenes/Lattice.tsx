import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {Steps, slot} from '../components/elec';
import {Frac, Label, Sqrt, Stage} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// 12.9 Energi kisi. Kisi NaCl 3×3×3 berputar (proyeksi perspektif, diurutkan menurut kedalaman); ion pusat Na⁺:
// 6 tetangga Cl⁻ pada r₀ (tarik), 12 Na⁺ pada √2 r₀ (tolak), 8 Cl⁻ pada √3 r₀ → deret Madelung M = 1,748;
// U = −M k e² |z₊z₋| / r₀ = −(1,748)(1,440 eV·nm)/(0,282 nm) = −8,93 eV = −861 kJ/mol; tolakan awan elektron ≈ 1/8 →
// 754 kJ/mol vs terukur 787 (meleset 4 %). MgO: |z₊z₋| = 4, r₀ = 0,210 nm → ≈ 5× (terukur ≈ 3800 kJ/mol).

type Ion3 = {i: number; j: number; k: number; pos: boolean; d2: number};
const IONS: Ion3[] = [];
for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) IONS.push({i, j, k, pos: (i + j + k + 3) % 2 === 1, d2: i * i + j * j + k * k});
// (i+j+k) genap ↔ sama dengan pusat (Na⁺); pusat: i=j=k=0 → (0+3)%2 = 1 → pos = true
const EDGES: [number, number][] = [];
IONS.forEach((a, m) =>
  IONS.forEach((b, n) => {
    if (n > m && Math.abs(a.i - b.i) + Math.abs(a.j - b.j) + Math.abs(a.k - b.k) === 1) EDGES.push([m, n]);
  }),
);

const NA = C.work;
const CY = 395;
const CL = C.spr;
const MG = C.gold;
const OX = '#ff6b6b';

/** Proyeksi titik kisi (satuan jarak tetangga) ke layar. */
const proj = (x: number, y: number, z: number, yaw: number, pitch: number, a: number, cx: number, cy: number) => {
  const x1 = x * Math.cos(yaw) + z * Math.sin(yaw);
  const z1 = -x * Math.sin(yaw) + z * Math.cos(yaw);
  const y1 = y * Math.cos(pitch) - z1 * Math.sin(pitch);
  const z2 = y * Math.sin(pitch) + z1 * Math.cos(pitch);
  const f = 6 / (6 + z2); // perspektif lembut
  return {x: cx + x1 * a * f, y: cy + y1 * a * f, f, z: z2};
};

const Ball: React.FC<{x: number; y: number; r: number; color: string; label: string; op: number; glow: number}> = ({x, y, r, color, label, op, glow}) => {
  const id = `lat-${color.replace('#', '')}`;
  return (
    <g opacity={op}>
      <defs>
        <radialGradient id={id} cx="35%" cy="30%" r="78%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="30%" stopColor={color} />
          <stop offset="100%" stopColor={color} stopOpacity="0.55" />
        </radialGradient>
      </defs>
      {glow > 0.01 ? <circle cx={x} cy={y} r={r * (1.45 + 0.15 * glow)} fill={color} opacity={0.3 * glow} /> : null}
      <circle cx={x} cy={y} r={r} fill={`url(#${id})`} stroke={color} strokeWidth={2} />
      <ellipse cx={x - r * 0.33} cy={y - r * 0.4} rx={r * 0.28} ry={r * 0.16} fill="#fff" opacity={0.5} transform={`rotate(-30 ${x - r * 0.33} ${y - r * 0.4})`} />
      {r > 14 ? (
        <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.head} fontWeight={700} fontSize={r * 0.66} fill="#0b1022">
          {label}
        </text>
      ) : null}
    </g>
  );
};

export const Lattice: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  const appear = ramp(t, -0.2, 1.4, EASE_IN_OUT);
  // berayun pelan di antara sudut miring (tidak pernah tepat menghadap sisi kubus, agar ion tidak bertumpuk segaris)
  const yaw = 0.62 + 0.24 * Math.sin(t * 0.22);
  const pitch = 0.5 + 0.06 * Math.sin(t * 0.31);

  // sorotan tetangga bergantian
  const s1on = ramp(t, wordOf(0, 'enam') - 0.2, wordOf(0, 'enam') + 0.5);
  const s2on = ramp(t, wordOf(0, 'belas') - 0.2, wordOf(0, 'belas') + 0.5);
  const s3on = ramp(t, wordOf(0, 'seterusnya') - 0.2, wordOf(0, 'seterusnya') + 0.5);
  const hlOff = ramp(t, cue(2) - 0.3, cue(2) + 0.6);
  const sh1 = s1on * (1 - 0.65 * s2on) * (1 - hlOff);
  const sh2 = s2on * (1 - 0.65 * s3on) * (1 - hlOff);
  const sh3 = s3on * (1 - hlOff);
  const center = 0.6 + 0.4 * Math.sin(t * 2.4);

  // r₀ dan tolakan awan elektron
  const r0 = ramp(t, cue(2) - 0.1, cue(2) + 0.7) * (1 - ramp(t, cue(5) - 0.3, cue(5) + 0.3));
  const rep = ramp(t, wordOf(3, 'menolak') - 0.3, wordOf(3, 'menolak') + 1.0) * (1 - ramp(t, cue(4) + 0.5, cue(4) + 1.4));
  const squeeze = rep * (0.5 + 0.5 * Math.sin(t * 3));

  // MgO di samping
  const mgo = ramp(t, cue(5) - 0.2, cue(5) + 1.6, EASE_IN_OUT);
  const cxN = mix(600, 330, mgo);
  const aN = mix(150, 125, mgo);
  const cxM = 890;
  const aM = 125 * (0.210 / 0.282);

  // batang perbandingan energi
  const bars = ramp(t, cue(4) - 0.1, cue(4) + 0.7);
  const kmax = mix(800, 3900, mgo); // skala sumbu berubah mulus saat MgO masuk
  const BW = 640;
  const BX = 300;

  const drawLattice = (cx: number, cy: number, a: number, cPos: string, cNeg: string, lPos: string, lNeg: string, op: number, hl: boolean, rPos: number, rNeg: number) => {
    const P = IONS.map((n) => ({n, ...proj(n.i, n.j, n.k, yaw, pitch, a, cx, cy)}));
    const order = P.map((_, i) => i).sort((m, n) => P[n].z - P[m].z);
    const glowOf = (n: Ion3) => (!hl ? 0 : n.d2 === 0 ? center : n.d2 === 1 ? sh1 : n.d2 === 2 ? sh2 : sh3);
    return (
      <g opacity={op}>
        {EDGES.map(([m, n], e) => (
          <line key={e} x1={P[m].x} y1={P[m].y} x2={P[n].x} y2={P[n].y} stroke="#8a96c8" strokeOpacity={0.28} strokeWidth={2.5 * P[m].f} />
        ))}
        {/* garis dari pusat ke tetangga yang disorot: kuning = tarik, merah = tolak */}
        {hl
          ? P.map((q, m) => {
              const g = q.n.d2 === 1 ? sh1 : q.n.d2 === 2 ? sh2 : q.n.d2 === 3 ? sh3 : 0;
              if (g < 0.01) return null;
              const attract = q.n.d2 % 2 === 1;
              return (
                <line
                  key={`h${m}`}
                  x1={P[13].x}
                  y1={P[13].y}
                  x2={q.x}
                  y2={q.y}
                  stroke={attract ? C.force : C.heat}
                  strokeWidth={4}
                  strokeOpacity={0.85 * g}
                  strokeDasharray={attract ? undefined : '10 8'}
                />
              );
            })
          : null}
        {order.map((m) => {
          const q = P[m];
          const isPos = q.n.pos;
          return (
            <Ball key={m} x={q.x} y={q.y} r={(isPos ? rPos : rNeg) * q.f * (a / 165)} color={isPos ? cPos : cNeg} label={isPos ? lPos : lNeg} op={1} glow={glowOf(q.n)} />
          );
        })}
      </g>
    );
  };

  // titik pusat dan tetangga +x untuk penanda r₀ / tolakan
  const pc = proj(0, 0, 0, yaw, pitch, aN, cxN, CY);
  const px = proj(1, 0, 0, yaw, pitch, aN, cxN, CY);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {drawLattice(cxN, CY, aN * appear, NA, CL, 'Na⁺', 'Cl⁻', appear, true, 18, 26)}
        {/* r₀ */}
        <g opacity={r0}>
          <line x1={pc.x} y1={pc.y - 58} x2={px.x} y2={px.y - 58} stroke={C.gold} strokeWidth={3} />
          <line x1={pc.x} y1={pc.y - 70} x2={pc.x} y2={pc.y - 46} stroke={C.gold} strokeWidth={3} />
          <line x1={px.x} y1={px.y - 70} x2={px.x} y2={px.y - 46} stroke={C.gold} strokeWidth={3} />
          <Label x={600} y={722} size={28} color={C.gold} font="serif" italic>
            r₀ = 0,282 nm (Na⁺–Cl⁻ terdekat)
          </Label>
        </g>
        {/* tolakan: awan elektron yang bertumpang tindih */}
        <g opacity={rep}>
          <circle cx={pc.x} cy={pc.y} r={aN * 0.58 + 4 * squeeze} fill={C.press} opacity={0.16} stroke={C.press} strokeOpacity={0.7} strokeWidth={2} />
          <circle cx={px.x} cy={px.y} r={aN * 0.62 + 4 * squeeze} fill={C.press} opacity={0.16} stroke={C.press} strokeOpacity={0.7} strokeWidth={2} />
          <Label x={600} y={758} size={26} color={C.press}>
            awan elektron bertumpang tindih → tolak
          </Label>
        </g>
        <Label x={cxN} y={712} size={30} color={C.ink} opacity={mgo}>NaCl</Label>
        <Label x={cxN} y={746} size={22} color={C.muted} font="mono" opacity={mgo}>r₀ = 0,282 nm · |z₊z₋| = 1</Label>

        {/* MgO */}
        {drawLattice(cxM, CY, aM * mgo, MG, OX, 'Mg²⁺', 'O²⁻', mgo, false, 18, 26)}
        <Label x={cxM} y={712} size={30} color={C.ink} opacity={mgo}>MgO</Label>
        <Label x={cxM} y={746} size={22} color={C.muted} font="mono" opacity={mgo}>r₀ = 0,210 nm · |z₊z₋| = 4</Label>

        {/* batang perbandingan energi kisi (kJ/mol) */}
        <g opacity={bars} transform={`translate(0 ${mix(0, 20, mgo)})`}>
          {[
            {l: 'taksiran NaCl', v: 754, c: C.cyan, y: 790, op: 1 - mgo},
            {l: 'terukur NaCl', v: 787, c: C.work, y: mix(838, 790, mgo), op: 1},
            {l: 'terukur MgO', v: 3800, c: C.gold, y: 838, op: mgo},
          ].map((b) => (
            <g key={b.l} opacity={b.op}>
              <Label x={BX - 16} y={b.y} size={24} color={b.c} anchor="end">{b.l}</Label>
              <rect x={BX} y={b.y - 13} width={Math.min(BW, (BW * b.v) / kmax) * bars} height={26} rx={9} fill={b.c} opacity={0.85} />
              <Label x={BX + Math.min(BW, (BW * b.v) / kmax) * bars + 14} y={b.y} size={24} color={C.ink} anchor="start" font="mono">
                {b.v === 3800 ? '≈ 3800' : String(b.v)}
              </Label>
            </g>
          ))}
          <Label x={BX + BW + 40} y={814} size={26} color={C.gold} anchor="start" opacity={ramp(t, wordOf(4, 'empat') - 0.2, wordOf(4, 'empat') + 0.5) * (1 - mgo)}>
            selisih ≈ 4 %
          </Label>
        </g>
      </Stage>

      <Steps
        x={1490}
        y={282}
        t={t}
        op={1}
        accent={C.work}
        title="Tetangga & tetapan Madelung"
        size={26}
        rows={[
          {at: wordOf(0, 'enam'), label: 'tetangga 1', node: <>6 Cl⁻ pada r₀ (tarik)</>},
          {at: wordOf(0, 'belas'), label: 'tetangga 2', node: <>12 Na⁺ pada <Sqrt>2</Sqrt> r₀ (tolak)</>},
          {at: wordOf(1, 'Deret'), label: 'deret', node: <>M = 6 − <Frac n="12" d={<Sqrt>2</Sqrt>} /> + <Frac n="8" d={<Sqrt>3</Sqrt>} /> − <Frac n="6" d="2" /> + …</>},
          {at: wordOf(1, 'koma'), label: 'NaCl', node: <>M = 1,748</>, hl: true},
        ]}
      />
      <Steps
        x={1490}
        y={700}
        t={t}
        op={slot(t, cue(2) - 0.1, cue(5) + 0.1)}
        accent={C.cyan}
        title="Energi kisi NaCl"
        size={26}
        rows={[
          {at: cue(2) + 0.2, label: 'rumus', node: <>U = −<Frac n={<>M k e² |z₊z₋|</>} d="r₀" /></>},
          {at: wordOf(2, 'Energi'), label: 'hitung', node: <>U = −<Frac n="(1,748)(1,440 eV·nm)" d="0,282 nm" /> ≈ −8,93 eV</>},
          {at: wordOf(2, 'kilojoule'), label: <>× N<sub>A</sub></>, node: <>≈ −861 kJ/mol</>},
          {at: wordOf(3, 'seperdelapan'), label: 'tolakan', node: <>861 × <Frac n="7" d="8" /> ≈ 754 kJ/mol</>, hl: true},
        ]}
      />
      <Steps
        x={1490}
        y={700}
        t={t}
        op={ramp(t, cue(5) - 0.1, cue(5) + 0.6)}
        accent={C.gold}
        title="MgO dengan rumus yang sama"
        size={26}
        rows={[
          {at: wordOf(5, 'dua'), label: 'muatan', node: <>|z₊z₋| = 2 × 2 = 4</>},
          {at: wordOf(5, 'pendek'), label: 'jarak', node: <>r₀ = 0,210 nm</>},
          {at: wordOf(5, 'lima') - 0.6, label: 'rasio', node: <>4 × <Frac n="0,282" d="0,210" /> ≈ 5,4</>},
          {at: wordOf(5, 'lima'), label: 'terukur', node: <>≈ 3800 kJ/mol ≈ 5 × NaCl</>, hl: true},
        ]}
      />
    </AbsoluteFill>
  );
};
