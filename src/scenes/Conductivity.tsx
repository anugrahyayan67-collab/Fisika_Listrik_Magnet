import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp, rand} from '../anim';
import {Ion, Plan, Steps, slot} from '../components/elec';
import {integ} from '../components/flowwire';
import {Frac, Label, Stage, Sup} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// 13.9 Hantaran larutan. Sel konduktivitas (elektrode 1 cm², jarak 1 cm): kation hijau ke katode (−), anion ungu ke
// anode (+). KCl 0,0100 M, κ = 0,1413 S/m → R = L/(κA) ≈ 708 Ω. Konduktivitas molar: asam asetat 0,0100 M Λ = 16,2 vs
// Λ° = 390,7 S·cm²/mol → α = 0,0415, Ka = cα²/(1 − α) ≈ 1,8×10⁻⁵ (peta berpikir). Larutan asam asetat: hanya ±4 %
// molekul terion (sedikit ion bergerak, banyak molekul netral diam). Akhir: jembatan Wheatstone kecil (Arrhenius–Ostwald).

const ten = (e: number | string) => (
  <>
    10<Sup>{e}</Sup>
  </>
);
const mod = (x: number, m: number) => ((x % m) + m) % m;
const BX0 = 160;
const BX1 = 860;
const BY0 = 300;
const BY1 = 680;

export const Conductivity: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  const sIn = ramp(t, -0.2, 0.9);
  const drift = 40 * integ(t, cue(0) + 1.0, cue(0) + 2.6);
  const kcl = ramp(t, wordOf(1, 'kalium') - 0.3, wordOf(1, 'kalium') + 0.6) * (1 - ramp(t, cue(2) + 1.0, cue(2) + 2.2, EASE_IN_OUT));
  const acetic = ramp(t, cue(2) + 1.0, cue(2) + 2.2, EASE_IN_OUT);
  const bars = ramp(t, wordOf(2, 'enam') - 0.2, wordOf(2, 'enam') + 0.7);
  const bridge = ramp(t, cue(4) - 0.2, cue(4) + 0.8);
  const Rshow = ramp(t, wordOf(1, 'tujuh') - 0.2, wordOf(1, 'tujuh') + 0.5);

  const L = BX1 - BX0 - 140;
  const ions = Array.from({length: 26}, (_, k) => {
    const kat = k % 2 === 0;
    const x0 = BX0 + 70 + mod(rand(k * 7 + 1) * L + (kat ? drift : -drift), L);
    const y = BY0 + 50 + rand(k * 11 + 3) * (BY1 - BY0 - 100) + 8 * Math.sin(t * 1.4 + k);
    const fade = Math.min(1, (x0 - BX0 - 70) / 40, (BX0 + 70 + L - x0) / 40);
    return {x: x0, y, kat, fade: Math.max(0, fade)};
  });

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* sel konduktivitas */}
        <g opacity={sIn}>
          <defs>
            <linearGradient id="condSol" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3aa8ff" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#3aa8ff" stopOpacity="0.26" />
            </linearGradient>
          </defs>
          <path d={`M${BX0},${BY0 - 40} L${BX0},${BY1 - 20} Q${BX0},${BY1} ${BX0 + 20},${BY1} L${BX1 - 20},${BY1} Q${BX1},${BY1} ${BX1},${BY1 - 20} L${BX1},${BY0 - 40}`} fill="url(#condSol)" stroke="#c8d3f0" strokeWidth={4} />
          <rect x={BX0 + 26} y={BY0 - 60} width={20} height={BY1 - BY0 + 20} rx={5} fill={C.heat} />
          <rect x={BX1 - 46} y={BY0 - 60} width={20} height={BY1 - BY0 + 20} rx={5} fill={C.pot} />
          <Label x={BX0 + 36} y={BY0 - 86} size={30} color={C.heat}>+</Label>
          <Label x={BX1 - 36} y={BY0 - 86} size={30} color={C.pot}>−</Label>
          <path d={`M${BX0 + 36},${BY0 - 60} L${BX0 + 36},${BY0 - 120} L${BX1 - 36},${BY0 - 120} L${BX1 - 36},${BY0 - 60}`} fill="none" stroke="#7f8bb8" strokeWidth={3} />
          <g transform={`translate(${(BX0 + BX1) / 2} ${BY0 - 120})`}>
            <circle r={28} fill="#0b1022" stroke={C.gold} strokeWidth={3} />
            <text x={0} y={1} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.head} fontWeight={700} fontSize={22} fill={C.gold}>Ω</text>
          </g>
          <g transform={`translate(${(BX0 + BX1) / 2 + 150} ${BY0 - 120})`} opacity={Rshow * (1 - acetic)}>
            <rect x={-10} y={-26} width={150} height={52} rx={12} fill="rgba(10,16,36,0.92)" stroke={C.gold} strokeWidth={2} />
            <text x={65} y={1} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontSize={24} fill={C.gold}>708 Ω</text>
          </g>
          {/* KCl: banyak ion */}
          <g opacity={1 - acetic}>
            {ions.map((n, k) => (
              <Ion key={k} x={n.x} y={n.y} r={n.kat ? 15 : 19} label={n.kat ? '+' : '−'} color={n.kat ? C.work : C.spr} t={t} op={n.fade} />
            ))}
          </g>
          {/* asam asetat: sedikit ion, banyak molekul netral */}
          <g opacity={acetic}>
            {Array.from({length: 22}, (_, k) => {
              const x = BX0 + 90 + rand(k * 13 + 5) * (L - 20);
              const y = BY0 + 60 + rand(k * 17 + 2) * (BY1 - BY0 - 120) + 6 * Math.sin(t + k);
              return (
                <g key={`m${k}`} transform={`translate(${x} ${y}) rotate(${(k * 40 + t * 15) % 360})`}>
                  <ellipse rx={20} ry={11} fill="#8f9bc4" opacity={0.55} />
                  <circle cx={14} cy={0} r={7} fill="#c8cfe6" opacity={0.6} />
                </g>
              );
            })}
            {ions.slice(0, 2).map((n, k) => (
              <Ion key={k} x={n.x} y={n.y} r={n.kat ? 15 : 19} label={n.kat ? '+' : '−'} color={n.kat ? C.work : C.spr} t={t} op={n.fade} />
            ))}
            <Label x={(BX0 + BX1) / 2} y={BY1 + 40} size={24} color={C.muted}>asam asetat: hanya ±4 % molekul terion</Label>
          </g>
          <Label x={(BX0 + BX1) / 2} y={BY1 + 40} size={24} color={C.muted} opacity={kcl}>KCl 0,0100 M · elektrode 1 cm², jarak 1 cm</Label>
        </g>

        {/* batang konduktivitas molar */}
        <g opacity={bars * (1 - bridge)}>
          {[
            {l: 'terukur Λ', v: 16.2, c: C.cyan},
            {l: 'jika terurai sempurna Λ°', v: 390.7, c: C.muted},
          ].map((b, k) => (
            <g key={b.l}>
              <Label x={400} y={800 + k * 46} size={22} color={b.c} anchor="end">{b.l}</Label>
              <rect x={414} y={787 + k * 46} width={(440 * b.v) / 400} height={26} rx={9} fill={b.c} opacity={0.85} />
              <Label x={428 + (440 * b.v) / 400} y={800 + k * 46} size={22} color={C.ink} anchor="start" font="mono">{b.v.toFixed(1).replace('.', ',')}</Label>
            </g>
          ))}
        </g>

        {/* jembatan Wheatstone kecil (Arrhenius–Ostwald) */}
        <g opacity={bridge}>
          <path d="M680,770 L600,830 L680,890 L760,830 Z" fill="none" stroke="#c8d3f0" strokeWidth={3} />
          <circle cx={680} cy={830} r={18} fill="#0b1022" stroke={C.gold} strokeWidth={3} />
          <line x1={680} y1={834} x2={680} y2={818} stroke={C.gold} strokeWidth={3} />
          <path d={`M760,830 L${BX1 - 36},830 L${BX1 - 36},${BY1 + 10}`} fill="none" stroke="#7f8bb8" strokeWidth={2.5} strokeDasharray="6 5" />
          <Label x={570} y={830} size={24} color={C.gold} anchor="end">Arrhenius & Ostwald</Label>
          <Label x={570} y={862} size={20} color={C.muted} anchor="end">ion dibuktikan dari hambatan</Label>
        </g>
      </Stage>

      <Steps
        x={1490}
        y={290}
        t={t}
        op={slot(t, 0.3, cue(3) + 0.1)}
        accent={C.cyan}
        title="Konduktivitas"
        size={26}
        rows={[
          {at: wordOf(1, 'kebalikan'), label: 'definisi', node: <>κ = <Frac n="1" d="ρ" /></>},
          {at: wordOf(1, 'tujuh'), label: 'KCl', node: <>R = <Frac n="L" d="κ A" /> = <Frac n="0,0100" d={<>(0,1413)({ten('−4')})</>} /> ≈ 708 Ω</>},
          {at: wordOf(2, 'molar'), label: 'molar', node: <>Λ = <Frac n="κ" d="c" /></>, hl: true},
        ]}
      />
      <Stage>
        <Plan
          t={t}
          op={ramp(t, cue(3) - 0.1, cue(3) + 0.6)}
          title="PETA BERPIKIR"
          nodes={[
            {id: 'K', label: 'tetapan asam Ka', value: '1,8×10⁻⁵', x: 1490, y: 190, ask: wordOf(3, 'Ditanya'), solve: wordOf(3, 'Maka') + 0.6, w: 240},
            {id: 'a', label: 'ionisasi α', value: '0,0415', x: 1360, y: 320, ask: wordOf(3, 'alfa'), solve: wordOf(3, 'persen'), w: 200},
            {id: 'c', label: 'c', value: '0,0100 M', x: 1620, y: 320, ask: wordOf(3, 'alfa') + 0.3, given: true, w: 190},
            {id: 'L', label: 'Λ', value: '16,2', x: 1250, y: 450, ask: wordOf(3, 'hantaran'), given: true, w: 170},
            {id: 'L0', label: 'Λ°', value: '390,7', x: 1470, y: 450, ask: wordOf(3, 'hantaran') + 0.3, given: true, w: 170},
          ]}
          edges={[
            ['a', 'K'],
            ['c', 'K'],
            ['L', 'a'],
            ['L0', 'a'],
          ]}
        />
      </Stage>
      <Steps
        x={1490}
        y={700}
        t={t}
        op={ramp(t, cue(3) - 0.1, cue(3) + 0.6)}
        accent={C.gold}
        size={26}
        rows={[
          {at: wordOf(3, 'terion'), label: 'ionisasi', node: <>α = <Frac n="Λ" d="Λ°" /> = <Frac n="16,2" d="390,7" /> ≈ 0,0415</>},
          {at: wordOf(3, 'Maka'), label: 'tetapan', node: <>K<sub>a</sub> = <Frac n="c α²" d="1 − α" /> = <Frac n="(0,0100)(0,0415)²" d="0,9585" /></>},
          {at: wordOf(3, 'Maka') + 0.6, label: 'hasil', node: <>K<sub>a</sub> ≈ 1,8 × {ten('−5')}</>, hl: true},
        ]}
      />
    </AbsoluteFill>
  );
};

void mix;
