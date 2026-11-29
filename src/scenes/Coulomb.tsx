import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp} from '../anim';
import {Charge as Pt, FieldLines, Head, Plan, Steps, Tag, fieldLines, slot, type Q} from '../components/elec';
import {Frac, Glow, Label, Stage, Sub, Sup} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// 12.2 Hukum Coulomb: neraca puntir → F = k|q₁q₂|/r² (garis medan dihitung langsung; r → 2r, F → F/4)
// → Contoh 12.4 (+3 µC, −5 µC, 20 cm → 3,4 N) → Contoh 12.5 (hidrogen: listrik 2,3 × 10³⁹ kali gravitasi).

const ten = (e: number | string) => (
  <>
    10<Sup>{e}</Sup>
  </>
);
const CY = 470;

export const Coulomb: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const sA = slot(t, -0.2, cue(1) + 0.1);
  const sB = slot(t, cue(1) - 0.1, cue(5) + 0.1);
  const sC = ramp(t, cue(5) - 0.1, cue(5) + 0.6);

  // A: neraca puntir (tampak atas): lengan berputar sampai torsi benang mengimbangi gaya
  const tw = ramp(t, cue(0) + 1.2, cue(0) + 3.5, BACK);
  const armA = 26 * tw + 1.5 * Math.sin(t * 2.3) * tw;

  // B: dua muatan; r mengembang 2× (baris 2) lalu kembali untuk contoh (baris 3–4)
  const dbl = ramp(t, wordOf(2, 'dua') - 0.2, wordOf(2, 'dua') + 1.4, EASE_IN_OUT) * (1 - ramp(t, cue(3) - 0.4, cue(3) + 0.6, EASE_IN_OUT));
  const ex = ramp(t, cue(3) - 0.2, cue(3) + 0.6);
  const r = mix(240, 480, dbl);
  const x1 = 620 - r / 2;
  const x2 = 620 + r / 2;
  // muatan kanan: + (pengantar, sejenis) → − (contoh, tarik); dua versi garis medan bersilang-pudar
  const qsL: Q[] = [
    {p: [x1, CY], q: 1},
    {p: [x2, CY], q: 1},
  ];
  const qsU: Q[] = [
    {p: [x1, CY], q: 1},
    {p: [x2, CY], q: -1},
  ];
  const linesL = [...fieldLines(qsL, 0, 14, {box: [60, 1180, 150, 860]}), ...fieldLines(qsL, 1, 14, {box: [60, 1180, 150, 860]})];
  const linesU = fieldLines(qsU, 0, 14, {box: [60, 1180, 150, 860]});
  const fLen = (240 * 240 * 90) / (r * r); // panjang panah ∝ 1/r²
  const fOp = ramp(t, cue(1) + 0.4, cue(1) + 1.2);

  // C: atom hidrogen + batang log gaya listrik vs gravitasi
  const eA = t * 1.6;
  const barE = ramp(t, cue(6) - 0.2, cue(6) + 1.2);
  const barG = ramp(t, cue(7) - 0.2, cue(7) + 1.2);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* A: neraca puntir */}
        <g opacity={sA}>
          <Glow x={620} y={CY} r={420} color="force" opacity={0.18} />
          <circle cx={620} cy={CY} r={330} fill="none" stroke={C.faint} strokeWidth={2} strokeDasharray="4 10" />
          {Array.from({length: 13}, (_, k) => {
            const a = ((-60 + k * 10) * Math.PI) / 180;
            return <line key={k} x1={620 + 310 * Math.cos(a)} y1={CY + 310 * Math.sin(a)} x2={620 + 330 * Math.cos(a)} y2={CY + 330 * Math.sin(a)} stroke={C.muted} strokeWidth={2} />;
          })}
          <g transform={`rotate(${armA} 620 ${CY})`}>
            <line x1={340} y1={CY} x2={900} y2={CY} stroke="#c8cfe6" strokeWidth={5} />
            <Pt x={900} y={CY} r={26} sign={1} t={t} />
            <circle cx={340} cy={CY} r={22} fill="#7f8bb8" />
          </g>
          <circle cx={620} cy={CY} r={10} fill={C.gold} />
          <Pt x={620 + 310 * Math.cos(-0.62)} y={CY + 310 * Math.sin(-0.62)} r={26} sign={1} t={t} op={ramp(t, cue(0) + 0.5, cue(0) + 1.1)} />
          <path d={`M ${620 + 360 * Math.cos(0)} ${CY} A 360 360 0 0 1 ${620 + 360 * Math.cos((armA * Math.PI) / 180)} ${CY + 360 * Math.sin((armA * Math.PI) / 180)}`} fill="none" stroke={C.gold} strokeWidth={4} opacity={tw} />
          <Label x={1020} y={CY + 120} size={28} color={C.gold} opacity={tw} anchor="start">
            sudut puntir ∝ gaya
          </Label>
        </g>

        {/* B: dua muatan + garis medan + panah gaya */}
        <g opacity={sB}>
          <FieldLines lines={linesL} p={ramp(t, cue(1) - 0.2, cue(1) + 1.6)} t={t} op={0.85 * (1 - ex)} />
          <FieldLines lines={linesU} p={ramp(t, cue(1) - 0.2, cue(1) + 1.6)} t={t} op={0.85 * ex} />
          <Pt x={x1} y={CY} r={34} sign={1} t={t} />
          <g opacity={1 - ex}>
            <Pt x={x2} y={CY} r={34} sign={1} t={t} />
          </g>
          <g opacity={ex}>
            <Pt x={x2} y={CY} r={34} sign={-1} t={t} />
          </g>
          {/* panah gaya: tolak (pengantar) / tarik (contoh) */}
          {[0, 1].map((m) => (
            <g key={m} opacity={fOp * (m ? ex : 1 - ex)}>
              <line x1={x1 + (m ? 40 : -40)} y1={CY} x2={x1 + (m ? fLen : -fLen)} y2={CY} stroke={C.force} strokeWidth={7} />
              <Head x={x1 + (m ? fLen : -fLen)} y={CY} ang={m ? 0 : 180} color={C.force} s={15} />
              <line x1={x2 + (m ? -40 : 40)} y1={CY} x2={x2 + (m ? -fLen : fLen)} y2={CY} stroke={C.force} strokeWidth={7} />
              <Head x={x2 + (m ? -fLen : fLen)} y={CY} ang={m ? 180 : 0} color={C.force} s={15} />
            </g>
          ))}
          {/* penanda jarak r */}
          <g opacity={fOp}>
            <line x1={x1} y1={CY + 110} x2={x2} y2={CY + 110} stroke={C.ink} strokeWidth={2.5} />
            <line x1={x1} y1={CY + 95} x2={x1} y2={CY + 125} stroke={C.ink} strokeWidth={2.5} />
            <line x1={x2} y1={CY + 95} x2={x2} y2={CY + 125} stroke={C.ink} strokeWidth={2.5} />
            {[
              {s: 'r', o: (1 - ex) * (1 - dbl)},
              {s: '2r', o: (1 - ex) * dbl},
              {s: 'r = 0,20 m', o: ex},
            ].map((l) => (
              <Label key={l.s} x={620} y={CY + 145} size={32} color={C.ink} font="serif" italic opacity={l.o}>
                {l.s}
              </Label>
            ))}
          </g>
          <Tag x={620} y={CY - 150} text="F → F/4" color={C.force} op={ramp(t, wordOf(2, 'seperempat') - 0.2, wordOf(2, 'seperempat') + 0.4) * (1 - ex)} size={32} />
          <Tag x={x1} y={CY - 90} text="+3,0 μC" color={C.heat} op={ex} />
          <Tag x={x2} y={CY - 90} text="−5,0 μC" color={C.pot} op={ex} />
          <Tag x={620} y={CY + 230} text="F ≈ 3,4 N, sama besar, berlawanan" color={C.force} op={ramp(t, cue(4) + 0.4, cue(4) + 1)} size={26} />
        </g>

        {/* C: hidrogen + perbandingan gaya */}
        <g opacity={sC}>
          <Glow x={420} y={CY} r={300} color="heat" opacity={0.25} />
          <circle cx={420} cy={CY} r={200} fill="none" stroke={C.pot} strokeOpacity={0.35} strokeWidth={2} strokeDasharray="5 9" />
          <Pt x={420} y={CY} r={26} sign={1} t={t} />
          <Pt x={420 + 200 * Math.cos(eA)} y={CY + 200 * Math.sin(eA)} r={16} sign={-1} t={t} />
          <line x1={420} y1={CY} x2={420 + 200 * Math.cos(eA)} y2={CY + 200 * Math.sin(eA)} stroke={C.ink} strokeOpacity={0.4} strokeWidth={2} strokeDasharray="4 6" />
          <Label x={420} y={CY + 250} size={26} color={C.muted} font="mono">
            r = 5,29 × 10⁻¹¹ m
          </Label>
          {/* skala log: panjang batang ∝ eksponen */}
          <g transform="translate(720 0)">
            <line x1={0} y1={250} x2={0} y2={760} stroke={C.faint} strokeWidth={2} />
            <rect x={20} y={320} width={430 * barE} height={56} rx={12} fill={C.force} opacity={0.85} />
            <Label x={30} y={300} size={24} color={C.force} anchor="start" opacity={barE}>
              listrik: 8,2 × 10⁻⁸ N
            </Label>
            <rect x={20} y={470} width={Math.max(4, 6 * barG)} height={56} rx={4} fill={C.spr} opacity={0.9} />
            <Label x={30} y={450} size={24} color={C.spr} anchor="start" opacity={barG}>
              gravitasi: 3,6 × 10⁻⁴⁷ N
            </Label>
            <Label x={215} y={640} size={40} color={C.gold} weight={700} opacity={ramp(t, wordOf(7, 'sembilan') - 0.2, wordOf(7, 'sembilan') + 0.6)}>
              ×2,3 × 10³⁹
            </Label>
          </g>
        </g>
        <Plan
          t={t}
          op={slot(t, cue(3) - 0.1, cue(5) + 0.1)}
          title="PETA BERPIKIR"
          nodes={[
            {id: 'F', label: 'gaya F', value: '3,4 N', x: 1500, y: 220, ask: wordOf(3, 'Ditanya'), solve: wordOf(4, 'tiga')},
            {id: 'qs', label: 'q dalam C', value: '3,0 & 5,0 × 10⁻⁶', x: 1340, y: 360, ask: wordOf(3, 'butuh'), solve: wordOf(3, 'coulomb', 3), w: 250},
            {id: 'rs', label: 'r dalam m', value: '0,20 m', x: 1680, y: 360, ask: wordOf(3, 'butuh') + 0.3, solve: wordOf(3, 'meter', 2)},
            {id: 'q', label: 'q₁, q₂', value: '+3, −5 μC', x: 1340, y: 490, ask: wordOf(3, 'Semuanya'), given: true},
            {id: 'r', label: 'r', value: '20 cm', x: 1680, y: 490, ask: wordOf(3, 'Semuanya') + 0.2, given: true},
          ]}
          edges={[
            ['qs', 'F'],
            ['rs', 'F'],
            ['q', 'qs'],
            ['r', 'rs'],
          ]}
        />
      </Stage>

      <Steps
        x={1490}
        y={430}
        t={t}
        op={slot(t, cue(1) - 0.1, cue(3) + 0.1)}
        accent={C.force}
        title="Hukum Coulomb"
        size={38}
        rows={[
          {
            at: wordOf(1, 'besar'),
            node: (
              <>
                F = k <Frac n={<>|q<Sub>1</Sub>q<Sub>2</Sub>|</>} d={<>r²</>} />
              </>
            ),
            hl: true,
          },
          {at: wordOf(2, 'Tetapan'), node: <>k = <Frac n="1" d="4πε₀" /> ≈ 8,99 × {ten(9)} N·m²/C²</>},
          {at: wordOf(2, 'epsilon'), node: <>ε₀ ≈ 8,85 × {ten('−12')} C²/(N·m²)</>},
          {at: wordOf(2, 'seperempat'), node: <>r → 2r ⇒ F → F/4</>, hl: true},
        ]}
      />
      <Steps
        x={1500}
        y={730}
        t={t}
        op={slot(t, cue(3) - 0.1, cue(5) + 0.1)}
        accent={C.force}
        size={30}
        rows={[
          {at: cue(4) + 0.1, node: <>F = <Frac n={<>(8,99 × {ten(9)})(3,0 × {ten('−6')})(5,0 × {ten('−6')})</>} d="(0,20)²" /></>},
          {at: wordOf(4, 'tiga'), node: <>F ≈ 3,4 N (tarik-menarik)</>, hl: true},
        ]}
      />
      <Steps
        x={1490}
        y={430}
        t={t}
        op={sC}
        accent={C.gold}
        title="Listrik vs gravitasi (hidrogen)"
        size={32}
        rows={[
          {at: cue(5) + 0.4, node: <>F<Sub>e</Sub> = <Frac n="k e²" d="r²" /></>},
          {at: wordOf(6, 'delapan'), node: <>F<Sub>e</Sub> ≈ 8,2 × {ten('−8')} N</>},
          {at: wordOf(6, 'gravitasi'), node: <>F<Sub>g</Sub> = <Frac n={<>G m<Sub>e</Sub> m<Sub>p</Sub></>} d="r²" /></>},
          {at: cue(7) + 0.3, node: <>F<Sub>g</Sub> ≈ 3,6 × {ten('−47')} N</>},
          {at: wordOf(7, 'sembilan'), node: <><Frac n={<>F<Sub>e</Sub></>} d={<>F<Sub>g</Sub></>} /> ≈ 2,3 × {ten(39)}</>, hl: true},
        ]}
      />
    </AbsoluteFill>
  );
};
