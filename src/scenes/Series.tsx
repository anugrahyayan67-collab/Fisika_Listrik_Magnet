import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {BatterySym, Bulb, Flow, Resistor, Steps, Wire, slot, type P} from '../components/elec';
import {Frac, Label, Stage} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// 13.5 Seri & paralel. Panel A (seri): 2, 3, 5 Ω pada 20 V → 2,0 A; tegangan 4 + 6 + 10 V (batang bertumpuk).
// Panel B (paralel): 6 ∥ 12 Ω pada 12 V → 4,0 Ω; 2 A dan 1 A (partikel lebih cepat di cabang 6 Ω).
// Panel C (gabungan): 4 Ω seri (6 ∥ 3) → bagian paralel menyusut jadi 2 Ω → total 6 Ω, 2,0 A; mengembang lagi:
// 4,0 V, 0,67 A + 1,33 A = 2,0 A. Baris akhir: dua lampu 60 W/220 V diseri → 15 W tiap lampu (redup) vs paralel 60 W.
// Laju partikel arus ∝ besar arus (jarak antarpartikel sama).

const SER: P[] = [
  [120, 430],
  [120, 230],
  [560, 230],
  [560, 430],
  [120, 430],
];

export const Series: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  const pA = ramp(t, -0.2, 0.9);
  const vBars = ramp(t, wordOf(1, 'Tegangannya') - 0.2, wordOf(1, 'empat') + 0.8, EASE_IN_OUT);
  const pB = ramp(t, cue(2) - 0.2, cue(2) + 0.8);
  const pC = ramp(t, cue(4) - 0.2, cue(4) + 0.8);
  const shrink = ramp(t, wordOf(4, 'dua') - 0.4, wordOf(4, 'dua') + 0.8, EASE_IN_OUT) * (1 - ramp(t, cue(5) - 0.3, cue(5) + 0.9, EASE_IN_OUT));
  const total = ramp(t, wordOf(4, 'enam', 1) - 0.3, wordOf(4, 'enam', 1) + 0.6) * (1 - ramp(t, cue(5) - 0.3, cue(5) + 0.5));
  const splitLab = ramp(t, wordOf(5, 'tujuh') - 0.3, wordOf(5, 'tujuh') + 0.6);
  const lamps = ramp(t, cue(6) - 0.2, cue(6) + 0.8);
  const cUp = ramp(t, cue(6) - 0.3, cue(6) + 1.0, EASE_IN_OUT);
  const dimA = (on: number) => 1 - 0.45 * on; // panel lama diredupkan sedikit saat panel baru dibahas

  const v = 26; // px/s per ampere
  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* A: seri */}
        <g opacity={pA * dimA(pC)}>
          <Label x={120} y={176} size={24} color={C.gold} anchor="start">seri</Label>
          <Wire pts={SER} />
          <Flow pts={SER} dist={v * 2 * t} color={C.cyan} op={0.9} gap={40} />
          <BatterySym x={120} y={330} rot={90} />
          <Label x={70} y={330} size={22} color={C.ink} font="mono" anchor="end">20 V</Label>
          {[
            {x: 230, l: '2 Ω'},
            {x: 345, l: '3 Ω'},
            {x: 460, l: '5 Ω'},
          ].map((r) => (
            <Resistor key={r.x} x={r.x} y={230} len={80} label={r.l} />
          ))}
          <Label x={340} y={330} size={26} color={C.cyan} font="mono" opacity={ramp(t, wordOf(1, 'arus') - 0.2, wordOf(1, 'arus') + 0.5)}>I = 2,0 A di mana-mana</Label>
          {/* batang tegangan bertumpuk */}
          <g opacity={vBars}>
            {[
              {v0: 0, v1: 4, c: C.spr},
              {v0: 4, v1: 10, c: C.kin},
              {v0: 10, v1: 20, c: C.press},
            ].map((b, k) => (
              <g key={k}>
                <rect x={140 + b.v0 * 20} y={460} width={(b.v1 - b.v0) * 20 * Math.min(1, Math.max(0, vBars * 3 - k))} height={24} fill={b.c} opacity={0.85} />
                <Label x={140 + ((b.v0 + b.v1) / 2) * 20} y={505} size={20} color={b.c} font="mono">{`${b.v1 - b.v0} V`}</Label>
              </g>
            ))}
            <Label x={560} y={472} size={20} color={C.ink} font="mono" anchor="start">= 20 V</Label>
          </g>
        </g>

        {/* B: paralel */}
        <g opacity={pB * dimA(pC)}>
          <Label x={340} y={555} size={24} color={C.gold}>paralel</Label>
          <Wire pts={[[360, 600], [140, 600], [140, 830], [360, 830]]} />
          <Wire pts={[[360, 600], [520, 600], [520, 830], [360, 830]]} />
          <Wire pts={[[360, 600], [360, 830]]} />
          <BatterySym x={140} y={715} rot={90} />
          <Label x={90} y={715} size={22} color={C.ink} font="mono" anchor="end">12 V</Label>
          <Resistor x={360} y={715} rot={90} len={90} />
          <Resistor x={520} y={715} rot={90} len={90} />
          <Label x={385} y={715} size={22} color={C.gold} font="mono" anchor="start">6 Ω</Label>
          <Label x={545} y={715} size={22} color={C.gold} font="mono" anchor="start">12 Ω</Label>
          <Flow pts={[[140, 830], [140, 600], [360, 600]]} dist={v * 3 * t} color={C.cyan} op={0.9} gap={40} />
          <Flow pts={[[360, 600], [360, 830]]} dist={v * 2 * t} color={C.cyan} op={0.9} gap={40} />
          <Flow pts={[[360, 600], [520, 600], [520, 830], [360, 830]]} dist={v * 1 * t} color={C.cyan} op={0.9} gap={40} />
          <Flow pts={[[360, 830], [140, 830]]} dist={v * 3 * t} color={C.cyan} op={0.9} gap={40} />
          <g opacity={ramp(t, wordOf(3, 'dua', 2) - 0.2, wordOf(3, 'dua', 2) + 0.5)}>
            <Label x={300} y={760} size={22} color={C.cyan} font="mono" anchor="end">2 A</Label>
          </g>
          <g opacity={ramp(t, wordOf(3, 'satu') - 0.2, wordOf(3, 'satu') + 0.5)}>
            <Label x={590} y={760} size={22} color={C.cyan} font="mono" anchor="start">1 A</Label>
          </g>
        </g>

        {/* C: gabungan 4 Ω + (6 ∥ 3) */}
        <g opacity={pC} transform={`translate(0 ${mix(0, -40, cUp)}) scale(1)`}>
          <Label x={640} y={176} size={24} color={C.gold} anchor="start">gabungan</Label>
          <Wire pts={[[680, 520], [680, 250], [940, 250]]} />
          <Wire pts={[[940, 520], [680, 520]]} />
          <BatterySym x={680} y={385} rot={90} />
          <Label x={630} y={385} size={22} color={C.ink} font="mono" anchor="end">12 V</Label>
          <Resistor x={810} y={250} len={90} label="4 Ω" />
          <Flow pts={[[680, 520], [680, 250], [940, 250]]} dist={v * 2 * t} color={C.cyan} op={0.9} gap={40} />
          <Flow pts={[[940, 520], [680, 520]]} dist={v * 2 * t} color={C.cyan} op={0.9} gap={40} />
          {/* bagian paralel (memudar saat menyusut) */}
          <g opacity={1 - shrink}>
            <Wire pts={[[940, 250], [940, 520]]} />
            <Wire pts={[[940, 250], [1070, 250], [1070, 520], [940, 520]]} />
            <Resistor x={940} y={385} rot={90} len={90} />
            <Resistor x={1070} y={385} rot={90} len={90} />
            <Label x={915} y={385} size={22} color={C.gold} font="mono" anchor="end">6 Ω</Label>
            <Label x={1095} y={385} size={22} color={C.gold} font="mono" anchor="start">3 Ω</Label>
            <Flow pts={[[940, 250], [940, 520]]} dist={v * 0.67 * t} color={C.cyan} op={0.9} gap={40} />
            <Flow pts={[[940, 250], [1070, 250], [1070, 520], [940, 520]]} dist={v * 1.33 * t} color={C.cyan} op={0.9} gap={40} />
            <g opacity={splitLab}>
              <Label x={915} y={440} size={20} color={C.cyan} font="mono" anchor="end">0,67 A</Label>
              <Label x={1095} y={440} size={20} color={C.cyan} font="mono" anchor="start">1,33 A</Label>
              <Label x={1005} y={560} size={22} color={C.spr} font="mono">V = 4,0 V</Label>
            </g>
          </g>
          {/* kotak pengganti 2 Ω */}
          <g opacity={shrink}>
            <Wire pts={[[940, 250], [940, 520]]} />
            <rect x={925} y={335} width={70} height={100} rx={10} fill="#1b2550" stroke={C.gold} strokeWidth={3} />
            <Label x={940} y={385} size={26} color={C.gold} font="mono">2 Ω</Label>
          </g>
          <g opacity={total}>
            <rect x={760} y={580} width={300} height={56} rx={28} fill="rgba(10,16,36,0.92)" stroke={C.gold} strokeWidth={2.5} />
            <Label x={910} y={608} size={26} color={C.gold} font="mono">total 6 Ω → I = 2,0 A</Label>
          </g>
        </g>

        {/* D: dua lampu — seri redup vs paralel terang */}
        <g opacity={lamps}>
          <Wire pts={[[680, 820], [680, 700], [900, 700], [900, 820], [680, 820]]} />
          <BatterySym x={680} y={760} rot={90} />
          <rect x={740} y={680} width={140} height={40} fill="#0b1022" />
          <Bulb x={760} y={700} b={0.22 + 0.03 * Math.sin(t * 3)} r={22} />
          <Bulb x={850} y={700} b={0.22 + 0.03 * Math.sin(t * 3 + 1)} r={22} />
          <Label x={790} y={860} size={22} color={C.muted}>seri: 15 W tiap lampu</Label>
          <Wire pts={[[960, 820], [960, 660], [1120, 660], [1120, 820], [960, 820]]} />
          <Wire pts={[[960, 740], [1120, 740]]} />
          <BatterySym x={960} y={780} rot={90} />
          <rect x={1020} y={640} width={60} height={40} fill="#0b1022" />
          <rect x={1020} y={720} width={60} height={40} fill="#0b1022" />
          <Bulb x={1050} y={660} b={0.95} r={22} />
          <Bulb x={1050} y={740} b={0.95} r={22} />
          <Label x={1045} y={860} size={22} color={C.gold}>paralel: 60 W</Label>
        </g>
      </Stage>

      <Steps
        x={1490}
        y={265}
        t={t}
        op={slot(t, 0.3, cue(4) + 0.1)}
        accent={C.cyan}
        title="Seri"
        size={27}
        rows={[
          {at: wordOf(0, 'sama'), label: 'arus', node: <>I sama di semua hambatan</>},
          {at: wordOf(1, 'Tegangannya'), label: 'pengganti', node: <>R = 2 + 3 + 5 = 10 Ω</>},
          {at: wordOf(1, 'arus'), label: 'arus', node: <>I = <Frac n="20 V" d="10 Ω" /> = 2,0 A</>, hl: true},
        ]}
      />
      <Steps
        x={1490}
        y={680}
        t={t}
        op={slot(t, cue(2) - 0.1, cue(4) + 0.1)}
        accent={C.gold}
        title="Paralel"
        size={27}
        rows={[
          {at: wordOf(2, 'paralel'), label: 'tegangan', node: <>V sama di tiap cabang</>},
          {at: wordOf(2, 'Kebalikan'), label: 'pengganti', node: <><Frac n="1" d="R" /> = <Frac n="1" d="6" /> + <Frac n="1" d="12" /> → R = 4,0 Ω</>},
          {at: wordOf(3, 'dua', 2), label: 'cabang', node: <>I₆ = <Frac n="12" d="6" /> = 2 A,&nbsp; I₁₂ = <Frac n="12" d="12" /> = 1 A</>, hl: true},
        ]}
      />
      <Steps
        x={1490}
        y={480}
        t={t}
        op={ramp(t, cue(4) - 0.1, cue(4) + 0.6)}
        accent={C.gold}
        title="Dari dalam ke luar"
        size={26}
        rows={[
          {at: wordOf(4, 'dua'), label: '6 ∥ 3', node: <><Frac n="1" d="R" /> = <Frac n="1" d="6" /> + <Frac n="1" d="3" /> → 2 Ω</>},
          {at: wordOf(4, 'enam', 1), label: 'total', node: <>4 + 2 = 6 Ω</>},
          {at: wordOf(4, 'mengalirkan'), label: 'arus', node: <>I = <Frac n="12" d="6" /> = 2,0 A</>},
          {at: cue(5) + 0.4, label: 'paralel', node: <>V = (2,0)(2) = 4,0 V</>},
          {at: wordOf(5, 'tujuh'), label: 'cabang', node: <>I₆ = <Frac n="4" d="6" /> = 0,67 A,&nbsp; I₃ = <Frac n="4" d="3" /> = 1,33 A</>},
          {at: wordOf(5, 'Jumlahnya'), label: 'cek', node: <>0,67 + 1,33 = 2,0 A ✓</>, hl: true},
          {at: wordOf(6, 'lima'), label: 'lampu seri', node: <>R = 807 Ω tiap lampu: I²R ≈ 15 W</>},
        ]}
      />
    </AbsoluteFill>
  );
};
