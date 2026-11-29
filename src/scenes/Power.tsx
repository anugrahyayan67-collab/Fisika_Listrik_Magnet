import React from 'react';
import {AbsoluteFill, interpolateColors} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {BatterySym, Bulb, Flow, Plan, Resistor, Steps, Wire, slot, type P} from '../components/elec';
import {Frac, Label, Stage} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// 13.3 Energi & daya listrik. Atas: profil potensial sepanjang rangkaian (baterai mengangkat muatan, hambatan
// menurunkannya → percikan kalor) di atas rangkaiannya; P = IV = I²R = V²/R. Lampu 60 W / 220 V → 0,27 A, 807 Ω.
// Bawah: transmisi 100 kW lewat kabel 2 Ω: 220 V → 455 A, rugi 413 kW (kabel membara); 20 kV → 5 A, rugi 50 W.

const LOOP: P[] = [
  [180, 600],
  [180, 455],
  [900, 455],
  [900, 600],
  [180, 600],
];
// profil potensial: naik di baterai (kiri), datar di kawat, turun di hambatan (kanan atas)
const PX0 = 180;
const PX1 = 900;
const PY_LO = 380;
const PY_HI = 245;
const prof = (u: number): [number, number] => {
  // u: 0..1 sepanjang lintasan; 0–0.12 naik (baterai), 0.12–0.55 datar tinggi, 0.55–0.75 turun (hambatan), 0.75–1 datar rendah
  const x = PX0 + u * (PX1 - PX0);
  let y = PY_LO;
  if (u < 0.12) y = PY_LO - (PY_LO - PY_HI) * (u / 0.12);
  else if (u < 0.55) y = PY_HI;
  else if (u < 0.75) y = PY_HI + (PY_LO - PY_HI) * ((u - 0.55) / 0.2);
  return [x, y];
};
const PROF_D = Array.from({length: 101}, (_, k) => {
  const [x, y] = prof(k / 100);
  return `${k ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`;
}).join(' ');

export const Power: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  const sIn = ramp(t, -0.2, 0.9);
  const profOn = ramp(t, cue(0) + 0.3, cue(0) + 1.2);
  const heat = ramp(t, wordOf(1, 'kalor') - 0.4, wordOf(1, 'kalor') + 0.8);
  const toLamp = ramp(t, cue(2) - 0.2, cue(2) + 0.9, EASE_IN_OUT);

  // transmisi
  const tr = ramp(t, cue(3) - 0.1, cue(3) + 0.9);
  const lowV = ramp(t, wordOf(4, 'dua') - 0.2, wordOf(4, 'dua') + 0.6);
  const toHigh = ramp(t, wordOf(4, 'kilovolt') - 0.3, wordOf(4, 'kilovolt') + 1.2, EASE_IN_OUT);
  const glow = lowV * (1 - toHigh);
  const cableCol = interpolateColors(glow, [0, 1], ['#8a96c8', '#ff5a3c']);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* profil potensial */}
        <g opacity={sIn * profOn}>
          <line x1={PX0 - 30} y1={PY_LO + 20} x2={PX0 - 30} y2={PY_HI - 30} stroke={C.faint} strokeWidth={2} />
          <Label x={PX0 - 40} y={PY_HI - 40} size={22} color={C.spr} anchor="end">V</Label>
          <path d={PROF_D} fill="none" stroke={C.spr} strokeWidth={4} />
          <Label x={PX0 + 40} y={PY_HI - 30} size={22} color={C.muted} anchor="start">baterai mengangkat</Label>
          <Label x={prof(0.66)[0] + 60} y={prof(0.66)[1] - 6} size={22} color={C.press} anchor="start">turun di hambatan → kalor</Label>
          {Array.from({length: 9}, (_, k) => {
            const u = (((t * 0.11 + k / 9) % 1) + 1) % 1;
            const [x, y] = prof(u);
            const drop = Math.max(0, Math.min(1, (u - 0.55) / 0.04, (0.75 - u) / 0.04)); // mulus, tanpa ambang
            const f = Math.min(1, u * 20, (1 - u) * 20);
            return (
              <g key={k} opacity={f}>
                <circle cx={x} cy={y - 12} r={9} fill={C.kin} stroke="#fff" strokeWidth={1.5} />
                <circle cx={x + 6} cy={y - 26} r={14} fill={C.press} opacity={0.35 * drop} />
              </g>
            );
          })}
          {/* percikan kalor di bagian turun */}
          {Array.from({length: 8}, (_, k) => {
            const ph = (((t * 0.9 + k / 8) % 1) + 1) % 1;
            const [x, y] = prof(0.58 + 0.15 * ((k * 0.37) % 1));
            return <circle key={`s${k}`} cx={x + 30 * Math.sin(k * 2)} cy={y - 20 - 60 * ph} r={4} fill={C.press} opacity={Math.sin(Math.PI * ph) * 0.9} />;
          })}
        </g>

        {/* rangkaian */}
        <g opacity={sIn}>
          <Wire pts={LOOP} />
          <Flow pts={LOOP} dist={70 * t} color={C.cyan} op={0.8} gap={50} />
          <BatterySym x={180} y={528} rot={90} />
          <Label x={120} y={528} size={24} color={C.ink} anchor="end" font="mono" opacity={toLamp}>220 V</Label>
          <g opacity={1 - toLamp}>
            <Resistor x={640} y={455} len={160} label="R" h={0.25 + 0.75 * heat} />
            {Array.from({length: 6}, (_, k) => {
              const ph = (((t * 0.8 + k / 6) % 1) + 1) % 1;
              return <path key={k} d={`M${590 + k * 20},${430 - 50 * ph} q6,-10 0,-20`} fill="none" stroke={C.press} strokeWidth={3} opacity={heat * Math.sin(Math.PI * ph)} />;
            })}
          </g>
          <g opacity={toLamp}>
            <rect x={600} y={437} width={80} height={36} fill={C.bg} />
            <Bulb x={640} y={455} b={0.85 + 0.1 * Math.sin(t * 3)} r={40} />
            <Label x={640} y={400} size={26} color={C.gold} font="mono">60 W</Label>
            <Label x={700} y={505} size={24} color={C.cyan} font="mono" anchor="start" opacity={ramp(t, wordOf(2, 'nol') - 0.2, wordOf(2, 'nol') + 0.5)}>I ≈ 0,27 A</Label>
            <Label x={700} y={545} size={24} color={C.press} font="mono" anchor="start" opacity={ramp(t, wordOf(2, 'delapan') - 0.2, wordOf(2, 'delapan') + 0.5)}>R ≈ 807 Ω</Label>
          </g>
        </g>

        {/* transmisi listrik */}
        <g opacity={tr}>
          {/* pembangkit */}
          <rect x={110} y={690} width={120} height={110} rx={10} fill="#2a3560" stroke="#8a96c8" strokeWidth={3} />
          <rect x={140} y={640} width={26} height={60} fill="#3a4672" />
          {[0, 1, 2].map((k) => {
            const ph = (((t * 0.35 + k / 3) % 1) + 1) % 1;
            return <circle key={k} cx={153 + 10 * ph} cy={630 - 60 * ph} r={10 + 12 * ph} fill="#c8d3f0" opacity={0.35 * (1 - ph)} />;
          })}
          <Label x={170} y={830} size={22} color={C.muted}>100 kW</Label>
          {/* menara + kabel */}
          {[380, 640, 900].map((x) => (
            <g key={x}>
              <path d={`M${x - 26},860 L${x},680 L${x + 26},860 M${x - 40},700 L${x + 40},700`} fill="none" stroke="#8a96c8" strokeWidth={3} />
            </g>
          ))}
          <path d="M230,705 Q305,730 380,700 Q510,735 640,700 Q770,735 900,700 Q970,725 1030,710" fill="none" stroke={cableCol} strokeWidth={5 + 4 * glow} />
          <path d="M230,705 Q305,730 380,700 Q510,735 640,700 Q770,735 900,700 Q970,725 1030,710" fill="none" stroke="#ff5a3c" strokeWidth={18} opacity={0.25 * glow} />
          {/* kota */}
          {[0, 1, 2].map((k) => (
            <rect key={k} x={1030 + k * 34} y={760 - k * 26} width={30} height={100 + k * 26} fill="#2a3560" stroke="#8a96c8" strokeWidth={2} />
          ))}
          {Array.from({length: 6}, (_, k) => (
            <rect key={`w${k}`} x={1036 + (k % 3) * 34} y={780 + Math.floor(k / 3) * 30 - (k % 3) * 26} width={10} height={10} fill={C.gold} opacity={0.4 + 0.6 * toHigh} />
          ))}
          <Label x={300} y={668} size={24} color={C.muted}>kabel 2 Ω</Label>
          {/* pembacaan rugi */}
          <g transform="translate(640 720)" opacity={lowV}>
            <rect x={-260} y={-112} width={520} height={60} rx={30} fill="rgba(10,16,36,0.92)" stroke={interpolateColors(toHigh, [0, 1], ['#ff5a3c', C.work])} strokeWidth={2.5} />
            <text x={0} y={-80} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontSize={26} fill="#ff7a5c" opacity={1 - toHigh}>
              220 V: rugi 413 kW di kabel!
            </text>
            <text x={0} y={-80} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontSize={26} fill={C.work} opacity={toHigh}>
              20 kV: rugi hanya 50 W
            </text>
          </g>
        </g>
      </Stage>

      <Steps
        x={1490}
        y={250}
        t={t}
        op={slot(t, 0.3, cue(3) + 0.1)}
        accent={C.kin}
        title="Daya listrik"
        size={28}
        rows={[
          {at: wordOf(0, 'turun'), label: 'energi', node: <>U = Q V</>},
          {at: wordOf(0, 'daya'), label: 'daya', node: <>P = I V &nbsp;(watt)</>, hl: true},
          {at: wordOf(1, 'kuadrat'), label: 'hambatan', node: <>P = I² R = <Frac n="V²" d="R" /></>},
        ]}
      />
      <Steps
        x={1490}
        y={640}
        t={t}
        op={slot(t, cue(2) - 0.1, cue(3) + 0.1)}
        accent={C.gold}
        title="Lampu 60 W pada 220 V"
        size={28}
        rows={[
          {at: wordOf(2, 'nol'), label: 'arus', node: <>I = <Frac n="P" d="V" /> = <Frac n="60" d="220" /> ≈ 0,27 A</>},
          {at: wordOf(2, 'delapan'), label: 'hambatan', node: <>R = <Frac n="V²" d="P" /> = <Frac n="220²" d="60" /> ≈ 807 Ω</>, hl: true},
        ]}
      />
      <Stage>
        <Plan
          t={t}
          op={ramp(t, cue(3) - 0.1, cue(3) + 0.6)}
          title="PETA BERPIKIR"
          nodes={[
            {id: 'L', label: 'kalor di kabel', value: '413 kW / 50 W', x: 1490, y: 190, ask: wordOf(3, 'Ditanya'), solve: wordOf(4, 'watt', 1), w: 240},
            {id: 'I', label: 'arus I', value: '455 A / 5 A', x: 1340, y: 320, ask: wordOf(3, 'butuh'), solve: wordOf(4, 'kilovolt') + 0.6, w: 210},
            {id: 'R', label: 'R kabel', value: '2 Ω', x: 1650, y: 320, ask: wordOf(3, 'kalor') + 0.4, given: true, w: 190},
            {id: 'P', label: 'daya P', value: '100 kW', x: 1250, y: 450, ask: wordOf(3, 'dibagi'), given: true, w: 190},
            {id: 'V', label: 'tegangan V', value: '220 V / 20 kV', x: 1460, y: 450, ask: wordOf(3, 'dibagi') + 0.3, given: true, w: 210},
          ]}
          edges={[
            ['I', 'L'],
            ['R', 'L'],
            ['P', 'I'],
            ['V', 'I'],
          ]}
        />
      </Stage>
      <Steps
        x={1490}
        y={720}
        t={t}
        op={ramp(t, cue(3) - 0.1, cue(3) + 0.6)}
        accent={C.press}
        size={26}
        rows={[
          {at: wordOf(3, 'kalor', 1), label: 'rugi', node: <>P<sub>rugi</sub> = I² R,&nbsp; I = <Frac n="P" d="V" /></>},
          {at: wordOf(4, 'empat'), label: '220 V', node: <>I = <Frac n="100 000" d="220" /> ≈ 455 A → (455)²(2) ≈ 413 kW</>},
          {at: wordOf(4, 'kilovolt'), label: '20 kV', node: <>I = <Frac n="100 000" d="20 000" /> = 5 A → (5)²(2) = 50 W</>, hl: true},
        ]}
      />
    </AbsoluteFill>
  );
};

void mix;
