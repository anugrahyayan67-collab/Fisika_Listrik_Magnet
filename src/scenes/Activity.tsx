import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp, rand} from '../anim';
import {Ion, Plan, Steps, slot} from '../components/elec';
import {Frac, Label, Sqrt, Stage, Sup} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// 12.11 Koefisien aktivitas. Ion terbungkus awan bermuatan lawan → aktivitas a = γc. Hukum pembatas Debye–Hückel
// log γ± = −0,509|z₊z₋|√I: NaCl 0,01 M → log γ = −0,0509, γ ≈ 0,89 (terukur 0,90), 11 % kurang aktif.
// Contoh efek garam: AgCl, s₀ = 1,3×10⁻⁵ M; dalam KNO₃ 0,01 M: Ksp = γ²s² tetap → s = s₀/γ ≈ 1,5×10⁻⁵ M (+12 %).
// Penutup: kimia larutan = Coulomb ÷ εᵣ × perisai e^(−r/λ_D).

const ten = (e: number | string) => (
  <>
    10<Sup>{e}</Sup>
  </>
);

// gelas kimia
const GX0 = 190;
const GX1 = 870;
const GY0 = 190;
const GY1 = 740;
const inBeaker = (u: number, v: number): [number, number] => [GX0 + 40 + u * (GX1 - GX0 - 80), GY0 + 70 + v * (GY1 - GY0 - 150)];

type Mob = {u: number; v: number; ph: number; w: number; sgn: 1 | -1};
const mob = (n: number, seed: number): Mob[] =>
  Array.from({length: n}, (_, k) => ({u: rand(seed + k * 3), v: rand(seed + k * 5 + 1), ph: rand(seed + k * 7 + 2) * 6.28, w: 0.4 + rand(seed + k * 11) * 0.5, sgn: k % 2 ? 1 : -1}));
const NACL = mob(14, 10);
const AGCL = mob(16, 200); // 8 pasang Ag⁺/Cl⁻ terlarut
const SPEC = mob(14, 400); // K⁺ / NO₃⁻

const pos = (m: Mob, t: number, amp0 = 26): [number, number] => {
  const amp = amp0 * 1.8;
  const [x, y] = inBeaker(m.u, m.v);
  return [x + amp * Math.sin(t * m.w * 1.6 + m.ph) + 10 * Math.sin(t * m.w * 2.1 + m.ph * 1.3), y + amp * 0.8 * Math.cos(t * m.w * 0.8 + m.ph * 1.7)];
};

/** Awan bermuatan lawan di sekitar ion (gradien radial). */
const Cloud: React.FC<{x: number; y: number; r: number; color: string; op: number}> = ({x, y, r, color, op}) => {
  if (op <= 0.001) return null;
  const id = `cl-${color.replace('#', '')}`;
  return (
    <g opacity={op}>
      <defs>
        <radialGradient id={id}>
          <stop offset="30%" stopColor={color} stopOpacity="0.45" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r} fill={`url(#${id})`} />
    </g>
  );
};

const AG = '#cfd8ea';

export const Activity: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  // A: larutan NaCl, ion dipeluk awan
  const beaker = ramp(t, -0.2, 0.9);
  const sA = 1 - ramp(t, cue(3) - 0.4, cue(3) + 0.5, EASE_IN_OUT);
  const clouds = ramp(t, cue(0) + 0.3, wordOf(0, 'aktivitas') + 0.4, EASE_IN_OUT);
  const gam = mix(1, 0.89, ramp(t, wordOf(2, 'delapan') - 0.3, wordOf(2, 'delapan') + 1.0, EASE_IN_OUT));
  const barsA = ramp(t, wordOf(0, 'aktivitas') - 0.2, wordOf(0, 'aktivitas') + 0.6) * sA;

  // B: AgCl + KNO₃
  const sB = ramp(t, cue(3) - 0.2, cue(3) + 0.8);
  const spec = ramp(t, wordOf(3, 'kalium') - 0.3, wordOf(3, 'kalium') + 1.2, EASE_IN_OUT);
  const extra = ramp(t, wordOf(4, 'dibagi') - 0.2, wordOf(4, 'naik') + 0.4, EASE_IN_OUT); // satu pasang tambahan larut
  const shield = ramp(t, wordOf(4, 'efek') - 0.3, wordOf(4, 'efek') + 1.0);
  const sNew = ramp(t, wordOf(4, 'naik') - 0.2, wordOf(4, 'naik') + 0.6);

  // C: rangkuman rantai
  const chain = (k: number) => ramp(t, cue(5) + 0.3 + k * 1.1, cue(5) + 1.0 + k * 1.1);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* gelas kimia + air */}
        <g opacity={beaker}>
          <defs>
            <linearGradient id="actWater" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3aa8ff" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#3aa8ff" stopOpacity="0.28" />
            </linearGradient>
          </defs>
          <path d={`M${GX0 + 12},${GY0 + 48 + 5 * Math.sin(t * 1.3)} Q${(GX0 + GX1) / 2},${GY0 + 40 + 5 * Math.sin(t * 1.3 + 1)} ${GX1 - 12},${GY0 + 48 + 5 * Math.sin(t * 1.3 + 2)} L${GX1 - 12},${GY1 - 26} Q${GX1 - 12},${GY1 - 10} ${GX1 - 30},${GY1 - 10} L${GX0 + 30},${GY1 - 10} Q${GX0 + 12},${GY1 - 10} ${GX0 + 12},${GY1 - 26} Z`} fill="url(#actWater)" />
          <path d={`M${GX0 - 14},${GY0} L${GX0},${GY0 + 14} L${GX0},${GY1 - 20} Q${GX0},${GY1} ${GX0 + 20},${GY1} L${GX1 - 20},${GY1} Q${GX1},${GY1} ${GX1},${GY1 - 20} L${GX1},${GY0 + 14} L${GX1 + 14},${GY0}`} fill="none" stroke="#c8d3f0" strokeWidth={5} strokeLinejoin="round" opacity={0.8} />
          {[0.25, 0.5, 0.75].map((f) => (
            <line key={f} x1={GX1 - 50} y1={GY0 + 60 + f * (GY1 - GY0 - 100)} x2={GX1 - 14} y2={GY0 + 60 + f * (GY1 - GY0 - 100)} stroke="#c8d3f0" strokeWidth={3} opacity={0.5} />
          ))}
        </g>

        {/* A: ion NaCl dengan awan bermuatan lawan */}
        <g opacity={sA * beaker}>
          {NACL.map((m, k) => {
            const [x, y] = pos(m, t);
            return <Cloud key={`c${k}`} x={x} y={y} r={58} color={m.sgn > 0 ? C.pot : C.heat} op={clouds} />;
          })}
          {NACL.map((m, k) => {
            const [x, y] = pos(m, t);
            // ion tampak sedikit redup: terperisai sebagian (aktivitas < konsentrasi)
            return <Ion key={k} x={x} y={y} r={20} label={m.sgn > 0 ? 'Na⁺' : 'Cl⁻'} color={m.sgn > 0 ? C.work : C.spr} t={t} op={1 - 0.3 * clouds} />;
          })}
          <Label x={(GX0 + GX1) / 2} y={GY0 - 26} size={26} color={C.muted} opacity={beaker}>NaCl 0,01 M</Label>
        </g>
        {/* batang c vs a = γc */}
        <g opacity={barsA}>
          {[
            {l: 'konsentrasi c', w: 1, c: C.muted},
            {l: 'aktivitas a = γc', w: gam, c: C.gold},
          ].map((b, k) => (
            <g key={b.l}>
              <Label x={410} y={800 + k * 42} size={24} color={b.c} anchor="end">{b.l}</Label>
              <rect x={426} y={787 + k * 42} width={440 * b.w} height={26} rx={9} fill={b.c} opacity={0.85} />
            </g>
          ))}
          <Label x={426 + 440 * gam + 14} y={842} size={24} color={C.ink} anchor="start" font="mono">
            {`γ = ${gam.toFixed(2).replace('.', ',')}`}
          </Label>
          <Label x={1150} y={800} size={24} color={C.gold} anchor="end" opacity={ramp(t, wordOf(2, 'sebelas') - 0.2, wordOf(2, 'sebelas') + 0.5)}>
            11 % kurang aktif
          </Label>
        </g>

        {/* B: AgCl di dasar, ion terlarut, lalu K⁺/NO₃⁻ */}
        <g opacity={sB}>
          {/* kristal AgCl */}
          {Array.from({length: 18}, (_, k) => {
            const i = k % 6;
            const j = Math.floor(k / 6);
            const ag = (i + j) % 2 === 0;
            const gone = k === 2 ? extra : 0; // satu ion pojok ikut larut
            return <Ion key={k} x={440 + i * 34} y={GY1 - 30 - j * 34} r={ag ? 13 : 16} label="" color={ag ? AG : C.spr} t={t} op={1 - gone} />;
          })}
          <Label x={662} y={GY1 - 64} size={22} color={C.muted} anchor="start">← AgCl padat</Label>
          {/* penonton K⁺ / NO₃⁻ (tidak bereaksi) */}
          {SPEC.map((m, k) => {
            const [x, y] = pos(m, t + 3, 34);
            return <Ion key={`s${k}`} x={x} y={y} r={15} label={m.sgn > 0 ? 'K⁺' : ''} color={m.sgn > 0 ? C.kin : C.cyan} t={t} op={spec * 0.9} />;
          })}
          {/* Ag⁺ / Cl⁻ terlarut, diperisai awan */}
          {AGCL.map((m, k) => {
            const [x, y] = pos(m, t, 22);
            const yy = y * 0.82 + (GY0 + 70) * 0.18; // sedikit di atas kristal
            return (
              <g key={`a${k}`}>
                <Cloud x={x} y={yy} r={52} color={m.sgn > 0 ? C.cyan : C.kin} op={shield} />
                <Ion x={x} y={yy} r={m.sgn > 0 ? 15 : 18} label={m.sgn > 0 ? 'Ag⁺' : 'Cl⁻'} color={m.sgn > 0 ? AG : C.spr} t={t} />
              </g>
            );
          })}
          {/* pasangan tambahan yang larut (naik dari kristal) */}
          {(() => {
            const x = mix(508, 640, extra) + 10 * Math.sin(t * 1.3) * extra;
            const y = mix(GY1 - 30, 420, extra);
            return (
              <g opacity={extra}>
                <Cloud x={x} y={y} r={52} color={C.cyan} op={shield} />
                <Ion x={x} y={y} r={15} label="Ag⁺" color={AG} t={t} />
                <Ion x={x + 60} y={y + 30} r={18} label="Cl⁻" color={C.spr} t={t} />
              </g>
            );
          })()}
          <g transform={`translate(${(GX0 + GX1) / 2} ${GY0 - 26})`}>
            <Label x={0} y={0} size={26} color={C.muted} opacity={1 - spec}>AgCl dalam air murni</Label>
            <Label x={0} y={0} size={26} color={C.kin} opacity={spec}>AgCl dalam KNO₃ 0,01 M</Label>
          </g>
          {/* pembacaan kelarutan */}
          <g transform="translate(530 800)" opacity={ramp(t, wordOf(3, 'kelarutan') - 0.2, wordOf(3, 'kelarutan') + 0.6) * (1 - chain(0))}>
            <rect x={-250} y={-30} width={500} height={60} rx={30} fill="rgba(10,16,36,0.9)" stroke={C.gold} strokeWidth={2.5} />
            <text x={0} y={2} textAnchor="middle" dominantBaseline="central" fontFamily="Source Serif 4" fontSize={30} fill={C.ink} opacity={1 - sNew}>
              s = 1,3 × 10<tspan baselineShift="super" fontSize={19}>−5</tspan> mol/L
            </text>
            <text x={0} y={2} textAnchor="middle" dominantBaseline="central" fontFamily="Source Serif 4" fontSize={30} fill={C.gold} opacity={sNew}>
              s ≈ 1,5 × 10<tspan baselineShift="super" fontSize={19}>−5</tspan> mol/L (+12 %)
            </text>
          </g>
        </g>

        {/* C: rantai rangkuman */}
        {[
          {top: 'Coulomb', bot: 'F ∝ 1/r²', c: C.heat},
          {top: '÷ εᵣ', bot: 'dilemahkan pelarut', c: C.cyan},
          {top: '× perisai', bot: <>awan ion, λ<tspan baselineShift="sub" fontSize={15}>D</tspan></>, c: C.gold},
        ].map((b, k) => (
          <g key={b.top} opacity={chain(k)} transform={`translate(${280 + k * 300} 815)`}>
            <rect x={-125} y={-46} width={250} height={92} rx={20} fill="rgba(10,16,36,0.92)" stroke={b.c} strokeWidth={3} />
            <Label x={0} y={-16} size={30} color={b.c}>{b.top}</Label>
            <Label x={0} y={20} size={22} color={C.ink}>{b.bot}</Label>
            {k < 2 ? <path d="M138,0 l26,0 m-10,-10 l10,10 l-10,10" fill="none" stroke={C.muted} strokeWidth={3} opacity={chain(k + 1)} /> : null}
          </g>
        ))}
      </Stage>

      <Steps
        x={1490}
        y={300}
        t={t}
        op={slot(t, 0.3, cue(3) + 0.1)}
        accent={C.gold}
        title="Aktivitas"
        size={27}
        rows={[
          {at: wordOf(0, 'gamma'), label: 'konsentrasi efektif', node: <>a = γ c</>},
          {at: wordOf(1, 'log'), label: 'hukum pembatas', node: <>log γ<sub>±</sub> = −0,509 |z₊z₋| <Sqrt>I</Sqrt></>},
          {at: cue(2) + 0.3, label: 'NaCl 0,01 M', node: <>log γ = −0,509 × 1 × 0,1 = −0,0509</>},
          {at: wordOf(2, 'delapan'), label: 'hasil', node: <>γ ≈ 0,89 &nbsp;(terukur 0,90)</>, hl: true},
        ]}
      />
      <Stage>
        <Plan
          t={t}
          op={ramp(t, cue(3) - 0.1, cue(3) + 0.6)}
          title="PETA BERPIKIR"
          nodes={[
            {id: 's', label: 'kelarutan s', value: '≈ 1,5×10⁻⁵ M', x: 1490, y: 190, ask: wordOf(3, 'Bagaimana'), solve: wordOf(4, 'naik'), w: 240},
            {id: 'K', label: 'Ksp = γ²s² (tetap)', value: 's₀ = 1,3×10⁻⁵', x: 1305, y: 320, ask: wordOf(3, 'tetap'), given: true, w: 260},
            {id: 'g', label: 'koefisien γ', value: '0,89', x: 1680, y: 320, ask: wordOf(3, 'butuh', 0), solve: wordOf(4, 'delapan'), w: 200},
            {id: 'I', label: 'kekuatan ion I', value: '0,010', x: 1680, y: 445, ask: wordOf(3, 'kekuatan'), solve: cue(4) + 0.6, w: 220},
          ]}
          edges={[
            ['K', 's'],
            ['g', 's'],
            ['I', 'g'],
          ]}
        />
      </Stage>
      <Steps
        x={1490}
        y={700}
        t={t}
        op={ramp(t, cue(3) - 0.1, cue(3) + 0.6)}
        accent={C.kin}
        size={26}
        rows={[
          {at: cue(4) + 0.3, label: 'kekuatan ion', node: <>I = ½(0,01 + 0,01) = 0,010</>},
          {at: wordOf(4, 'delapan'), label: 'koefisien', node: <>γ = 10<Sup>−0,0509</Sup> ≈ 0,89</>},
          {at: wordOf(4, 'jadi'), label: 'Ksp tetap', node: <>γ² s² = s₀² &nbsp;→&nbsp; s = <Frac n="s₀" d="γ" /></>},
          {at: wordOf(4, 'dibagi'), label: 'hitung', node: <>s = <Frac n={<>1,3 × {ten('−5')}</>} d="0,89" /> ≈ 1,5 × {ten('−5')} M</>, hl: true},
          {at: wordOf(4, 'efek'), label: 'efek garam', node: <>awan K⁺/NO₃⁻ memperisai Ag⁺, Cl⁻</>},
        ]}
      />
    </AbsoluteFill>
  );
};
