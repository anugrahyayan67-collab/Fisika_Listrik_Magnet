import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {BatterySym, Bulb, Flow, Plan, Resistor, Steps, Wire, slot, type P} from '../components/elec';
import {Frac, Label, Stage} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// 13.4 Ggl & hambatan dalam. Analogi lingkar air (pompa → menara → kincir) lalu rangkaian baterai–lampu; baterai
// nyata = ε ideal + r di dalam kotak putus-putus; V = ε − Ir. Contoh 1,5 V, r = 0,5 Ω, lampu 2,5 Ω → 0,50 A, 1,25 V
// (1/6 hilang); baterai tua: r membesar → lampu redup. Aki 12,6 V → 10,6 V pada 50 A → r = 0,040 Ω (peta berpikir);
// hubung singkat 315 A; P(R) = ε²R/(R + r)² puncak ≈ 990 W pada R = r.

const LOOP: P[] = [
  [260, 620],
  [260, 300],
  [900, 300],
  [900, 620],
  [260, 620],
];

export const Emf: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  // analogi air → sisipan
  const water = ramp(t, -0.2, 0.9);
  const toInset = ramp(t, wordOf(0, 'ggl') - 0.6, wordOf(0, 'ggl') + 0.8, EASE_IN_OUT);
  const circ = ramp(t, wordOf(0, 'ggl') - 0.4, wordOf(0, 'ggl') + 0.8);

  // keadaan rangkaian
  const inner = ramp(t, wordOf(2, 'hambatan') - 0.3, wordOf(2, 'hambatan') + 0.8);
  const old = ramp(t, wordOf(4, 'tua') - 0.3, wordOf(4, 'membesar') + 0.6, EASE_IN_OUT) * (1 - ramp(t, cue(5) - 0.3, cue(5) + 0.5));
  const aki = ramp(t, cue(5) - 0.2, cue(5) + 0.9, EASE_IN_OUT);
  const shortC = ramp(t, wordOf(6, 'singkat') - 0.3, wordOf(6, 'singkat') + 0.7, EASE_IN_OUT);
  const r = 0.5 + 2.0 * old;
  const I = 1.5 / (2.5 + r);
  const Vlamp = 1.5 - I * r;
  const bright = (I * I * 2.5) / 0.625; // relatif terhadap baterai baru
  const Vread = mix(mix(1.5, Vlamp, ramp(t, cue(3) - 0.2, cue(3) + 0.6)), mix(12.6, 10.6, ramp(t, wordOf(5, 'Ditanya') - 0.4, wordOf(5, 'Ditanya') + 0.6)), aki) * (1 - shortC);
  const flowSpeed = mix(50 * (I / 0.5), 120, aki) * (1 + 3 * shortC);

  // grafik P(R)
  const graph = ramp(t, wordOf(6, 'kilowatt') - 0.4, wordOf(6, 'kilowatt') + 0.6);
  const GX0 = 300;
  const GX1 = 1000;
  const GY0 = 870;
  const GH = 140;
  const Pof = (R: number) => (12.6 * 12.6 * R) / (R + 0.04) ** 2;
  const gx = (R: number) => GX0 + (R / 0.2) * (GX1 - GX0);
  const gy = (P: number) => GY0 - (P / 1000) * GH;
  const pPath = Array.from({length: 160}, (_, k) => {
    const R = 0.0005 + (0.2 * k) / 159;
    return `${k ? 'L' : 'M'}${gx(R).toFixed(1)},${gy(Pof(R)).toFixed(1)}`;
  }).join(' ');
  const sweepR = 0.04 + 0.03 * Math.sin((t - cue(6)) * 1.1);

  const wheel = t * 2.2;
  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* analogi lingkar air */}
        <g opacity={water} transform={`translate(${mix(0, 60, toInset)} ${mix(0, 95, toInset)}) scale(${mix(1, 0.3, toInset)})`}>
          <rect x={150} y={140} width={880} height={700} rx={40} fill="rgba(10,16,36,0.75)" stroke={C.faint} strokeWidth={5} opacity={toInset} />
          {/* menara */}
          <rect x={300} y={200} width={180} height={110} rx={12} fill="#2a3a70" stroke="#8fb0ff" strokeWidth={4} />
          <rect x={306} y={230 + 6 * Math.sin(t * 1.5)} width={168} height={74 - 6 * Math.sin(t * 1.5)} rx={8} fill="#3aa8ff" opacity={0.6} />
          <path d="M480,250 L820,250 L820,470" fill="none" stroke="#7cc4ff" strokeWidth={16} strokeLinecap="round" opacity={0.7} />
          {/* kincir */}
          <g transform={`translate(820 540) rotate(${(wheel * 180) / Math.PI})`}>
            <circle r={66} fill="none" stroke={C.gold} strokeWidth={5} />
            {Array.from({length: 8}, (_, k) => (
              <line key={k} x1={0} y1={0} x2={66 * Math.cos((k * Math.PI) / 4)} y2={66 * Math.sin((k * Math.PI) / 4)} stroke={C.gold} strokeWidth={5} />
            ))}
          </g>
          <Label x={820} y={640} size={30} color={C.gold}>kincir (lampu)</Label>
          <path d="M820,610 L820,760 L390,760 L390,660" fill="none" stroke="#7cc4ff" strokeWidth={16} strokeLinecap="round" opacity={0.7} />
          {/* pompa */}
          <g transform="translate(390 600)">
            <circle r={58} fill="#1b2550" stroke={C.kin} strokeWidth={5} />
            <g transform={`rotate(${-(wheel * 240) / Math.PI})`}>
              {[0, 1, 2].map((k) => (
                <path key={k} d={`M0,0 L${46 * Math.cos((k * 2 * Math.PI) / 3)},${46 * Math.sin((k * 2 * Math.PI) / 3)}`} stroke={C.kin} strokeWidth={8} strokeLinecap="round" />
              ))}
            </g>
          </g>
          <path d="M390,540 L390,310" fill="none" stroke="#7cc4ff" strokeWidth={16} strokeLinecap="round" opacity={0.7} />
          <Label x={260} y={600} size={30} color={C.kin} anchor="end">pompa (ggl)</Label>
          {Array.from({length: 18}, (_, k) => {
            const u = (((t * 0.12 + k / 18) % 1) + 1) % 1;
            const segs: [number, number][] = [
              [390, 540],
              [390, 310],
              [480, 250],
              [820, 250],
              [820, 470],
              [820, 610],
              [820, 760],
              [390, 760],
              [390, 660],
            ];
            const L = segs.slice(1).map((p, i) => Math.hypot(p[0] - segs[i][0], p[1] - segs[i][1]));
            const tot = L.reduce((a, b) => a + b, 0);
            let d = u * tot;
            let i = 0;
            while (i < L.length - 1 && d > L[i]) {
              d -= L[i];
              i++;
            }
            const f = d / L[i];
            const x = segs[i][0] + (segs[i + 1][0] - segs[i][0]) * f;
            const y = segs[i][1] + (segs[i + 1][1] - segs[i][1]) * f;
            return <circle key={k} cx={x} cy={y} r={7} fill="#cfe9ff" opacity={0.9} />;
          })}
        </g>

        {/* rangkaian baterai – lampu */}
        <g opacity={circ} transform="translate(40 60)">
          <Wire pts={LOOP} />
          <Flow pts={LOOP} dist={flowSpeed * t} color={C.cyan} op={0.85} gap={46} />
          {/* baterai nyata: ε ideal + r */}
          <rect x={200} y={360} width={120} height={200} rx={16} fill="rgba(10,16,36,0.9)" stroke={C.kin} strokeWidth={2.5} strokeDasharray="8 6" opacity={inner} />
          <rect x={235} y={350} width={50} height={220} fill={C.bg} opacity={circ} />
          <BatterySym x={260} y={410} rot={90} />
          <Resistor x={260} y={515} rot={90} len={70 + 40 * old} h={0.2 + 0.6 * shortC} op={inner} />
          <Label x={330} y={515} size={26} color={C.kin} font="serif" italic anchor="start" opacity={inner}>r</Label>
          <Label x={330} y={400} size={28} color={C.kin} font="serif" italic anchor="start">ε</Label>
          <Label x={330} y={432} size={22} color={C.ink} font="mono" anchor="start" opacity={1 - aki}>1,5 V</Label>
          <Label x={330} y={432} size={22} color={C.ink} font="mono" anchor="start" opacity={aki}>12,6 V</Label>
          <Label x={260} y={600} size={22} color={C.muted} opacity={inner * (1 - aki)}>baterai</Label>
          <Label x={260} y={600} size={22} color={C.muted} opacity={inner * aki}>aki</Label>
          {/* beban: lampu → starter */}
          <g opacity={1 - aki}>
            <rect x={860} y={420} width={80} height={80} fill={C.bg} />
            <Bulb x={900} y={460} b={Math.min(1, 0.85 * bright)} r={40} />
            <Label x={960} y={460} size={24} color={C.gold} font="mono" anchor="start">2,5 Ω</Label>
          </g>
          <g opacity={aki * (1 - shortC)}>
            <circle cx={900} cy={460} r={44} fill="#1b2550" stroke={C.gold} strokeWidth={4} />
            <text x={900} y={462} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.head} fontWeight={700} fontSize={36} fill={C.gold}>M</text>
            <Label x={960} y={460} size={24} color={C.gold} anchor="start">starter, 50 A</Label>
          </g>
          {/* voltmeter di kutub */}
          <path d="M260,330 L150,330 L150,590 L260,590" fill="none" stroke="#7f8bb8" strokeWidth={2.5} strokeDasharray="6 5" />
          <circle cx={150} cy={460} r={26} fill="#0b1022" stroke={C.spr} strokeWidth={3} />
          <text x={150} y={461} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.head} fontWeight={700} fontSize={24} fill={C.spr}>V</text>
          <g transform="translate(560 470)">
            <rect x={-150} y={-34} width={300} height={68} rx={18} fill="rgba(10,16,36,0.92)" stroke={C.spr} strokeWidth={2.5} />
            <text x={0} y={2} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontSize={28} fill={C.spr}>
              {`V jepit = ${Vread.toFixed(2).replace('.', ',')} V`}
            </text>
          </g>
          {/* hubung singkat: kunci pas berpijar */}
          <g opacity={shortC}>
            <path d="M440,300 Q530,460 440,620" fill="none" stroke="#c8d0e0" strokeWidth={16} strokeLinecap="round" />
            <path d="M440,300 Q530,460 440,620" fill="none" stroke="#ff7a3c" strokeWidth={30} strokeLinecap="round" opacity={0.35 + 0.2 * Math.sin(t * 9)} />
            <Label x={540} y={385} size={26} color="#ff9a6c" anchor="start" font="mono">I = ε/r = 315 A!</Label>
          </g>
        </g>

        {/* grafik daya ke beban */}
        <g opacity={graph}>
          <line x1={GX0} y1={GY0} x2={GX1 + 20} y2={GY0} stroke={C.faint} strokeWidth={2.5} />
          <line x1={GX0} y1={GY0} x2={GX0} y2={GY0 - GH - 20} stroke={C.faint} strokeWidth={2.5} />
          <Label x={GX1 + 10} y={GY0 - 18} size={22} color={C.muted} anchor="end">R beban (Ω)</Label>
          <Label x={GX0 - 12} y={GY0 - GH - 10} size={22} color={C.muted} anchor="end">P</Label>
          <path d={pPath} fill="none" stroke={C.gold} strokeWidth={4} />
          <line x1={gx(0.04)} y1={GY0} x2={gx(0.04)} y2={gy(992)} stroke={C.gold} strokeWidth={2} strokeDasharray="5 5" />
          <Label x={gx(0.04) + 14} y={gy(992) - 14} size={22} color={C.gold} anchor="start" font="mono">R = r: ≈ 990 W</Label>
          <circle cx={gx(sweepR)} cy={gy(Pof(sweepR))} r={9} fill={C.gold} stroke="#0b1022" strokeWidth={3} />
        </g>
      </Stage>

      <Steps
        x={1490}
        y={250}
        t={t}
        op={slot(t, 0.3, cue(5) + 0.1)}
        accent={C.kin}
        title="Sumber ggl"
        size={28}
        rows={[
          {at: wordOf(1, 'energi'), label: 'ggl', node: <>ε = <Frac n="W" d="q" /> &nbsp;(J/C = V)</>},
          {at: wordOf(2, 'jepitnya'), label: 'baterai nyata', node: <>V = ε − I r</>, hl: true},
        ]}
      />
      <Steps
        x={1490}
        y={640}
        t={t}
        op={slot(t, cue(3) - 0.1, cue(5) + 0.1)}
        accent={C.gold}
        title="Baterai 1,5 V, r = 0,5 Ω, lampu 2,5 Ω"
        size={27}
        rows={[
          {at: wordOf(3, 'Arusnya'), label: 'arus', node: <>I = <Frac n="ε" d="R + r" /> = <Frac n="1,5" d="2,5 + 0,5" /> = 0,50 A</>},
          {at: wordOf(3, 'satu', 1), label: 'lampu', node: <>V = 1,5 − (0,50)(0,5) = 1,25 V</>, hl: true},
          {at: wordOf(4, 'Seperenam'), label: 'hilang', node: <><Frac n="Ir" d="ε" /> = <Frac n="0,25" d="1,5" /> = <Frac n="1" d="6" /></>},
        ]}
      />
      <Stage>
        <Plan
          t={t}
          op={ramp(t, cue(5) - 0.1, cue(5) + 0.6)}
          title="PETA BERPIKIR"
          nodes={[
            {id: 'r', label: 'hambatan dalam r', value: '0,040 Ω', x: 1490, y: 190, ask: wordOf(5, 'Ditanya'), solve: wordOf(5, 'nol'), w: 250},
            {id: 'e', label: 'ε', value: '12,6 V', x: 1290, y: 320, ask: wordOf(5, 'Rumus') + 0.4, given: true, w: 190},
            {id: 'V', label: 'V', value: '10,6 V', x: 1490, y: 320, ask: wordOf(5, 'Rumus') + 0.7, given: true, w: 190},
            {id: 'I', label: 'I', value: '50 A', x: 1690, y: 320, ask: wordOf(5, 'Rumus') + 1.0, given: true, w: 190},
          ]}
          edges={[
            ['e', 'r'],
            ['V', 'r'],
            ['I', 'r'],
          ]}
        />
      </Stage>
      <Steps
        x={1490}
        y={650}
        t={t}
        op={ramp(t, cue(5) - 0.1, cue(5) + 0.6)}
        accent={C.kin}
        size={27}
        rows={[
          {at: wordOf(5, 'balik'), label: 'balik', node: <>r = <Frac n="ε − V" d="I" /></>},
          {at: wordOf(5, 'dibagi'), label: 'hitung', node: <>r = <Frac n="12,6 − 10,6" d="50" /> = 0,040 Ω</>, hl: true},
          {at: wordOf(6, 'tiga'), label: 'hubung singkat', node: <>I = <Frac n="ε" d="r" /> = <Frac n="12,6" d="0,040" /> = 315 A</>},
          {at: wordOf(6, 'kilowatt'), label: 'daya maks', node: <>R = r: P = <Frac n="ε²" d="4r" /> ≈ 990 W</>, hl: true},
        ]}
      />
    </AbsoluteFill>
  );
};
