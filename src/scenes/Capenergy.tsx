import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, ramp} from '../anim';
import {BatterySym, CapSym, Flow, Plan, Steps, Tag, Wire, slot, type P} from '../components/elec';
import {Frac, Label, Stage, Sup} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// 12.7 Energi kapasitor: grafik V–Q (garis lurus), tiap paket muatan naik melewati V yang makin besar → luas segitiga
// ½QV = ½CV²; Contoh 12.35 defibrilator (70 µF, 5000 V, 5 ms → 875 J, ≈ 1,8 × 10⁵ W) dengan peta berpikir;
// Contoh 12.36 gabungan (2 ∥ 4 µF) seri 3 µF pada 12 V → 2 µF, 24 µC, 8 V & 4 V (peta berpikir).

const ten = (e: number | string) => (
  <>
    10<Sup>{e}</Sup>
  </>
);

export const Capenergy: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const sA = slot(t, -0.2, cue(2) + 0.1);
  const sB = slot(t, cue(2) - 0.1, cue(4) + 0.1);
  const sC = ramp(t, cue(4) - 0.1, cue(4) + 0.6);

  // A: grafik V–Q, paket muatan mengisi
  const fill = ramp(t, cue(0) + 0.6, cue(1) + 0.5);
  const GX = 180;
  const GY = 760;
  const GW = 760;
  const GH = 500;
  const n = 10;
  const tri = ramp(t, wordOf(1, 'setengah') - 0.3, wordOf(1, 'setengah') + 0.8);

  // B: defibrilator — denyut
  const zap = ramp(t, wordOf(3, 'Dibagi') - 0.1, wordOf(3, 'Dibagi') + 0.2) * (1 - ramp(t, wordOf(3, 'Dibagi') + 0.3, wordOf(3, 'Dibagi') + 1.2));
  const beat = 1 + 0.06 * Math.max(0, Math.sin(t * 6)) ** 8;

  // C: rangkaian gabungan
  const vLab = ramp(t, cue(6) - 0.2, cue(6) + 0.6);
  const top: P[] = [[260, 432], [260, 220], [960, 220], [960, 330]];
  const bot: P[] = [[260, 508], [260, 740], [960, 740], [960, 606]];

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* A: grafik V–Q */}
        <g opacity={sA}>
          <line x1={GX} y1={GY} x2={GX + GW + 40} y2={GY} stroke={C.faint} strokeWidth={2.5} />
          <line x1={GX} y1={GY} x2={GX} y2={GY - GH - 40} stroke={C.faint} strokeWidth={2.5} />
          <Label x={GX + GW + 40} y={GY + 34} size={28} color={C.muted} font="serif" italic>Q</Label>
          <Label x={GX - 30} y={GY - GH - 30} size={28} color={C.muted} font="serif" italic>V</Label>
          {Array.from({length: n}, (_, k) => {
            const on = ramp(t, cue(0) + 0.6 + (k * (cue(1) - cue(0))) / n, cue(0) + 1.0 + (k * (cue(1) - cue(0))) / n);
            const x = GX + (k * GW) / n;
            const h = ((k + 0.5) * GH) / n;
            return <rect key={k} x={x + 4} y={GY - h} width={GW / n - 8} height={h * on} rx={4} fill={C.kin} opacity={0.35 + 0.4 * on} />;
          })}
          <line x1={GX} y1={GY} x2={GX + GW * fill} y2={GY - GH * fill} stroke={C.spr} strokeWidth={5} />
          <path d={`M${GX},${GY} L${GX + GW},${GY - GH} L${GX + GW},${GY} Z`} fill={C.gold} opacity={0.25 * tri} stroke={C.gold} strokeWidth={3} strokeOpacity={tri} />
          <rect x={GX + 40} y={GY - GH - 30} width={420} height={70} rx={18} fill="rgba(10,16,36,0.85)" stroke={C.gold} strokeWidth={2} opacity={tri} />
          <Label x={GX + 250} y={GY - GH + 5} size={38} color={C.gold} weight={700} opacity={tri}>
            luas = ½QV = ½CV²
          </Label>
          <Label x={GX + GW * 0.3} y={GY - GH * 0.3 - 50} size={26} color={C.spr} opacity={fill}>
            V = Q / C (naik terus)
          </Label>
        </g>

        {/* B: defibrilator */}
        <g opacity={sB}>
          <g transform={`translate(560 470) scale(${3 * beat})`}>
            <path d="M0,30 C-60,-10 -40,-60 0,-30 C40,-60 60,-10 0,30 Z" fill={C.heat} opacity={0.85} />
          </g>
          <circle cx={560} cy={470} r={260 * zap + 30} fill="none" stroke={C.force} strokeWidth={8 * zap} opacity={zap} />
          {Array.from({length: 8}, (_, k) => {
            const a = (k / 8) * Math.PI * 2;
            return <path key={k} d={`M${560 + 160 * Math.cos(a)},${470 + 160 * Math.sin(a)} l${40 * Math.cos(a + 0.4)},${40 * Math.sin(a + 0.4)} l${-14 * Math.cos(a)},${16 * Math.sin(a)} l${44 * Math.cos(a - 0.3)},${44 * Math.sin(a - 0.3)}`} fill="none" stroke="#fff6c0" strokeWidth={4} opacity={zap} />;
          })}
          <Tag x={560} y={780} text="875 J dalam 5 ms" color={C.kin} op={ramp(t, cue(3) - 0.2, cue(3) + 0.5)} size={30} />
        </g>

        {/* C: rangkaian gabungan */}
        <g opacity={sC}>
          <Wire pts={top} />
          <Wire pts={bot} />
          <BatterySym x={260} y={470} rot={90} label="12 V" />
          {/* cabang paralel 2 µF & 4 µF di kanan atas, seri dengan 3 µF di kanan bawah */}
          <Wire pts={[[960, 330], [960, 360], [880, 360], [880, 380]]} />
          <Wire pts={[[960, 360], [1040, 360], [1040, 380]]} />
          <Wire pts={[[880, 460], [880, 480], [1040, 480], [1040, 460]]} />
          <Wire pts={[[960, 480], [960, 530]]} />
          <CapSym x={880} y={420} rot={90} label="" q={1} />
          <CapSym x={1040} y={420} rot={90} label="" q={1} />
          <CapSym x={960} y={570} rot={90} label="" q={1} />
          <Label x={830} y={420} size={24} color={C.gold} font="mono" anchor="end">2 μF</Label>
          <Label x={1090} y={420} size={24} color={C.gold} font="mono" anchor="start">4 μF</Label>
          <Label x={1010} y={575} size={24} color={C.gold} font="mono" anchor="start">3 μF</Label>
          <Flow pts={top} dist={t * 40} color={C.cyan} op={0.6} gap={60} />
          <Tag x={760} y={300} text="6 μF · 4 V" color={C.cyan} op={vLab} size={26} />
          <Tag x={760} y={620} text="3 μF · 8 V" color={C.cyan} op={vLab} size={26} />
        </g>
      </Stage>

      <Steps
        x={1490}
        y={480}
        t={t}
        op={sA}
        accent={C.gold}
        title="Energi tersimpan di medan"
        size={32}
        rows={[
          {at: wordOf(0, 'perlahan'), node: <>tiap muatan melewati V yang makin besar</>},
          {at: wordOf(1, 'rata-ratanya'), node: <>V rata-rata = ½V</>},
          {at: wordOf(1, 'setengah', 1), node: <>U = ½ C V²</>, hl: true},
        ]}
      />
      <Stage>
        <Plan
          t={t}
          op={sB}
          title="PETA BERPIKIR"
          nodes={[
            {id: 'P', label: 'daya rata-rata P', value: '≈ 1,8 × 10⁵ W', x: 1500, y: 220, ask: wordOf(2, 'Ditanya'), solve: wordOf(3, 'seratus'), w: 240},
            {id: 'U', label: 'energi U', value: '875 J', x: 1340, y: 360, ask: wordOf(2, 'energi'), solve: cue(3) + 0.4},
            {id: 't', label: 'waktu t', value: '5 ms', x: 1660, y: 360, ask: wordOf(2, 'Waktunya'), given: true},
            {id: 'CV', label: 'C, V', value: '70 μF, 5000 V', x: 1340, y: 490, ask: wordOf(2, 'setengah'), given: true, w: 220},
          ]}
          edges={[
            ['U', 'P'],
            ['t', 'P'],
            ['CV', 'U'],
          ]}
        />
        <Plan
          t={t}
          op={sC}
          title="PETA BERPIKIR"
          nodes={[
            {id: 'V', label: 'V tiap kapasitor', value: '8 V & 4 V', x: 1500, y: 200, ask: wordOf(4, 'Ditanya'), solve: cue(6) + 0.4, w: 240},
            {id: 'Q', label: 'muatan Q', value: '24 μC', x: 1500, y: 292, ask: wordOf(4, 'butuh'), solve: wordOf(5, 'puluh')},
            {id: 'C', label: 'C total', value: '2 μF', x: 1500, y: 384, ask: wordOf(4, 'total'), solve: wordOf(5, 'hasilnya')},
          ]}
          edges={[
            ['Q', 'V'],
            ['C', 'Q'],
          ]}
        />
      </Stage>
      <Steps
        x={1500}
        y={720}
        t={t}
        op={sB}
        accent={C.kin}
        size={30}
        rows={[
          {at: cue(3) - 0.2, node: <>U = ½(70 × {ten('−6')})(5000)² = 875 J</>},
          {at: wordOf(3, 'Dibagi'), node: <>P = <Frac n="875 J" d="0,005 s" /> ≈ 1,8 × {ten(5)} W</>, hl: true},
        ]}
      />
      <Steps
        x={1500}
        y={648}
        t={t}
        op={sC}
        accent={C.cyan}
        size={27}
        rows={[
          {at: wordOf(5, 'enam'), label: 'paralel', node: <>2 + 4 = 6 μF</>},
          {at: wordOf(5, 'enam') + 0.8, label: 'seri', node: <><Frac n="1" d="C" /> = <Frac n="1" d="6" /> + <Frac n="1" d="3" /> → C = 2 μF</>},
          {at: wordOf(5, 'puluh'), label: 'muatan', node: <>Q = (2 μF)(12 V) = 24 μC</>},
          {at: cue(6) + 0.3, label: '3 μF', node: <>V = <Frac n="24" d="3" /> = 8 V</>, hl: true},
          {at: cue(6) + 1.2, label: '6 μF', node: <>V = <Frac n="24" d="6" /> = 4 V &nbsp;✓ 8 + 4 = 12 V</>, hl: true},
        ]}
      />
    </AbsoluteFill>
  );
};
