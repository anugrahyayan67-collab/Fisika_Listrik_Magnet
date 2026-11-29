import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {Charge as Pt, FieldLines, Head, Plan, Steps, Tag, fieldLines, slot, type Q} from '../components/elec';
import {Frac, Label, Stage, Sub} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// 12.2 Superposisi: Contoh 12.6 (tiga muatan segaris → 0,92 N ke kiri), 12.7 (titik tanpa gaya 20 cm dari +4 µC),
// 12.8 (dua dimensi: 0,60 N kiri + 0,45 N atas → 0,75 N, 37°). Garis medan dihitung dari muatan-muatan itu.

const S = 1760; // px per meter (segaris: 0,50 m = 950 px)
const AY = 470;

const Vec: React.FC<{x: number; y: number; dx: number; dy: number; color: string; w?: number; op?: number; label?: string}> = ({x, y, dx, dy, color, w = 7, op = 1, label}) => {
  const L = Math.hypot(dx, dy);
  if (L < 4 || op <= 0.001) return null;
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  return (
    <g opacity={op}>
      <line x1={x} y1={y} x2={x + dx * (1 - 14 / L)} y2={y + dy * (1 - 14 / L)} stroke={color} strokeWidth={w} strokeLinecap="round" />
      <Head x={x + dx} y={y + dy} ang={ang} color={color} s={15} />
      {label ? (
        <Label x={x + dx / 2 + (dy !== 0 ? 34 : 0)} y={y + dy / 2 - (dx !== 0 ? 30 : 0)} size={26} color={color} font="mono">
          {label}
        </Label>
      ) : null}
    </g>
  );
};

export const Superpose: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const sA = slot(t, -0.2, cue(4) + 0.1);
  const sB = slot(t, cue(4) - 0.1, cue(6) + 0.1);
  const sC = ramp(t, cue(6) - 0.1, cue(6) + 0.6);

  // A: tiga muatan segaris (x = 0; 0,30; 0,50 m)
  const X0 = 120;
  const xs = [X0, X0 + 0.3 * S, X0 + 0.5 * S];
  const qA: Q[] = [
    {p: [xs[0], AY], q: 4},
    {p: [xs[1], AY], q: -2},
    {p: [xs[2], AY], q: 3},
  ];
  const linesA = [...fieldLines(qA, 0, 12, {box: [40, 1180, 150, 860]}), ...fieldLines(qA, 2, 10, {box: [40, 1180, 150, 860]})];
  const k = 200; // px per newton
  const f31 = ramp(t, cue(3) - 0.2, cue(3) + 0.6);
  const f32 = ramp(t, wordOf(3, 'satu') - 0.2, wordOf(3, 'satu') + 0.6);
  const res = ramp(t, wordOf(3, 'totalnya') - 0.2, wordOf(3, 'totalnya') + 0.8);

  // B: dua muatan positif 4 µC dan 1 µC terpisah 30 cm; muatan uji meluncur ke titik seimbang (20 cm)
  const BX0 = 260;
  const BS = 2400;
  const bx2 = BX0 + 0.3 * BS;
  const slide = ramp(t, cue(4) + 0.6, cue(5) + 2.2, EASE_IN_OUT);
  const xu = mix(BX0 - 160, BX0 + 0.2 * BS, slide) + (slide < 1 ? 0 : 4 * Math.sin(t * 3));
  const xm = (xu - BX0) / BS;
  const F1 = (dx: number) => (dx === 0 ? 0 : Math.sign(dx) / (dx * dx));
  const fa = 4 * F1(xm) * 1.6;
  const fb = 1 * F1(xm - 0.3) * 1.6;
  const clampV = (v: number) => Math.max(-240, Math.min(240, v));
  const qB: Q[] = [
    {p: [BX0, AY], q: 4},
    {p: [bx2, AY], q: 1},
  ];
  const linesB = [...fieldLines(qB, 0, 16, {box: [40, 1180, 150, 860]}), ...fieldLines(qB, 1, 8, {box: [40, 1180, 150, 860]})];

  // C: dua dimensi — q₁ di asal, q₂ di kanan 0,30 m, q₃ di atas 0,40 m
  const OX = 760;
  const OY = 640;
  const CS = 1000;
  const fx = ramp(t, wordOf(7, 'tolakan') - 0.2, wordOf(7, 'tolakan') + 0.6);
  const fy = ramp(t, wordOf(7, 'tarikan') - 0.2, wordOf(7, 'tarikan') + 0.6);
  const fr = ramp(t, cue(8) - 0.1, cue(8) + 0.8);
  const kC = 380;

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* A */}
        <g opacity={sA}>
          <FieldLines lines={linesA} p={ramp(t, cue(1) - 0.2, cue(1) + 1.6)} t={t} op={0.7} />
          <line x1={80} y1={AY + 120} x2={1160} y2={AY + 120} stroke={C.faint} strokeWidth={2.5} />
          {[0, 0.1, 0.2, 0.3, 0.4, 0.5].map((m) => (
            <g key={m}>
              <line x1={X0 + m * S} y1={AY + 112} x2={X0 + m * S} y2={AY + 128} stroke={C.muted} strokeWidth={2} />
              <Label x={X0 + m * S} y={AY + 150} size={22} color={C.muted} font="mono">
                {m.toFixed(1).replace('.', ',')}
              </Label>
            </g>
          ))}
          <Label x={1160} y={AY + 185} size={22} color={C.muted} anchor="end">
            x (m)
          </Label>
          <Pt x={xs[0]} y={AY} r={36} sign={1} t={t} />
          <Pt x={xs[1]} y={AY} r={28} sign={-1} t={t} />
          <Pt x={xs[2]} y={AY} r={32} sign={1} t={t} />
          <Tag x={xs[0]} y={AY - 80} text="+4 μC" color={C.heat} />
          <Tag x={xs[1]} y={AY - 80} text="−2 μC" color={C.pot} />
          <Tag x={xs[2]} y={AY - 80} text="+3 μC" color={C.heat} />
          <circle cx={xs[2]} cy={AY} r={52 + 3 * Math.sin(t * 3)} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="6 6" opacity={ramp(t, cue(1), cue(1) + 0.5)} />
          <Vec x={xs[2]} y={AY - 4} dx={0.43 * k} dy={0} color={C.force} op={f31} />
          <Label x={xs[2] + 0.43 * k / 2 + 20} y={AY + 50} size={26} color={C.force} font="mono" opacity={f31}>
            0,43 N
          </Label>
          <Vec x={xs[2]} y={AY + 4} dx={-1.35 * k} dy={0} color={C.force} op={f32} label="" />
          <Label x={xs[2] - 1.35 * k / 2} y={AY + 50} size={26} color={C.force} font="mono" opacity={f32}>
            1,35 N
          </Label>
          <Vec x={xs[2]} y={AY - 250} dx={-0.92 * k} dy={0} color={C.gold} w={9} op={res} label="0,92 N" />
          <Label x={xs[2] - 60} y={AY - 335} size={26} color={C.gold} opacity={res}>
            resultan ke kiri
          </Label>
        </g>

        {/* B */}
        <g opacity={sB}>
          <FieldLines lines={linesB} p={ramp(t, cue(4) - 0.2, cue(4) + 1.4)} t={t} op={0.7} />
          <Pt x={BX0} y={AY} r={38} sign={1} t={t} />
          <Pt x={bx2} y={AY} r={24} sign={1} t={t} />
          <Tag x={BX0} y={AY - 84} text="+4 μC" color={C.heat} />
          <Tag x={bx2} y={AY - 84} text="+1 μC" color={C.heat} />
          <Pt x={xu} y={AY} r={14} sign={1} t={t} glow={false} />
          <Vec x={xu} y={AY - 6} dx={clampV(fa)} dy={0} color={C.force} op={ramp(t, cue(4) + 0.4, cue(4) + 1)} />
          <Vec x={xu} y={AY + 6} dx={clampV(fb)} dy={0} color={C.pot} op={ramp(t, cue(4) + 0.4, cue(4) + 1)} />
          <g opacity={ramp(t, cue(5) + 1.8, cue(5) + 2.6)}>
            <line x1={BX0} y1={AY + 140} x2={BX0 + 0.2 * BS} y2={AY + 140} stroke={C.gold} strokeWidth={3} />
            <line x1={BX0 + 0.2 * BS} y1={AY + 140} x2={bx2} y2={AY + 140} stroke={C.cyan} strokeWidth={3} />
            <Label x={BX0 + 0.1 * BS} y={AY + 175} size={28} color={C.gold} font="mono">
              x = 0,20 m
            </Label>
            <Label x={BX0 + 0.25 * BS} y={AY + 175} size={28} color={C.cyan} font="mono">
              0,10 m
            </Label>
            <Label x={(BX0 + bx2) / 2} y={AY + 230} size={28} color={C.ink}>
              dua kali lebih jauh dari muatan yang empat kali lebih besar
            </Label>
          </g>
        </g>

        {/* C: dua dimensi */}
        <g opacity={sC}>
          <line x1={OX - 520} y1={OY} x2={OX + 380} y2={OY} stroke={C.faint} strokeWidth={2} />
          <line x1={OX} y1={OY + 120} x2={OX} y2={OY - 470} stroke={C.faint} strokeWidth={2} />
          <line x1={OX} y1={OY} x2={OX + 0.3 * CS} y2={OY} stroke={C.muted} strokeDasharray="5 6" strokeWidth={2} />
          <line x1={OX} y1={OY} x2={OX} y2={OY - 0.4 * CS} stroke={C.muted} strokeDasharray="5 6" strokeWidth={2} />
          <Label x={OX + 0.15 * CS} y={OY + 34} size={24} color={C.muted} font="mono">
            0,30 m
          </Label>
          <Label x={OX + 60} y={OY - 0.2 * CS} size={24} color={C.muted} font="mono" anchor="start">
            0,40 m
          </Label>
          <Pt x={OX} y={OY} r={30} sign={1} t={t} />
          <Pt x={OX + 0.3 * CS} y={OY} r={32} sign={1} t={t} />
          <Pt x={OX} y={OY - 0.4 * CS} r={34} sign={-1} t={t} />
          <Tag x={OX + 60} y={OY + 64} text="+2" color={C.heat} />
          <Tag x={OX + 0.3 * CS} y={OY + 70} text="+3" color={C.heat} />
          <Tag x={OX + 80} y={OY - 0.4 * CS} text="−4" color={C.pot} />
          <Vec x={OX} y={OY} dx={-0.6 * kC} dy={0} color={C.force} op={fx} />
          <Label x={OX - 0.3 * kC} y={OY + 36} size={26} color={C.force} font="mono" opacity={fx}>
            0,60 N
          </Label>
          <Vec x={OX} y={OY} dx={0} dy={-0.45 * kC} color={C.force} op={fy} label="0,45 N" />
          <g opacity={fr}>
            <line x1={OX - 0.6 * kC} y1={OY} x2={OX - 0.6 * kC} y2={OY - 0.45 * kC} stroke={C.force} strokeWidth={2} strokeDasharray="5 6" />
            <line x1={OX} y1={OY - 0.45 * kC} x2={OX - 0.6 * kC} y2={OY - 0.45 * kC} stroke={C.force} strokeWidth={2} strokeDasharray="5 6" />
          </g>
          <Vec x={OX} y={OY} dx={-0.6 * kC} dy={-0.45 * kC} color={C.gold} w={9} op={fr} />
          <path d={`M ${OX - 110} ${OY} A 110 110 0 0 1 ${OX - 110 * 0.8} ${OY - 110 * 0.6}`} fill="none" stroke={C.gold} strokeWidth={3} opacity={fr} />
          <Label x={OX - 140} y={OY - 28} size={24} color={C.gold} opacity={fr}>
            37°
          </Label>
          <Label x={OX - 0.3 * kC - 90} y={OY - 0.225 * kC - 40} size={30} color={C.gold} font="mono" weight={700} opacity={fr}>
            0,75 N
          </Label>
        </g>
        <Plan
          t={t}
          op={sA}
          title="PETA BERPIKIR"
          nodes={[
            {id: 'F', label: 'F total pada q₃', value: '0,92 N ←', x: 1500, y: 220, ask: wordOf(2, 'Ditanya'), solve: wordOf(3, 'totalnya'), w: 240},
            {id: 'a', label: 'F₃₁', value: '0,43 N →', x: 1350, y: 360, ask: wordOf(2, 'butuh'), solve: cue(3) + 0.3},
            {id: 'b', label: 'F₃₂', value: '1,35 N ←', x: 1650, y: 360, ask: wordOf(2, 'butuh') + 0.3, solve: wordOf(3, 'satu')},
            {id: 'ra', label: 'r₃₁', value: '0,50 m', x: 1350, y: 490, ask: wordOf(2, 'jarak'), solve: wordOf(2, 'lima')},
            {id: 'rb', label: 'r₃₂', value: '0,20 m', x: 1650, y: 490, ask: wordOf(2, 'jarak') + 0.2, solve: wordOf(2, 'meter')},
          ]}
          edges={[
            ['a', 'F'],
            ['b', 'F'],
            ['ra', 'a'],
            ['rb', 'b'],
          ]}
        />
      </Stage>

      <Steps
        x={1500}
        y={730}
        t={t}
        op={sA}
        accent={C.force}
        size={29}
        rows={[
          {at: cue(3) + 0.1, node: <>F₃₁ = k <Frac n="(4 μC)(3 μC)" d="(0,50 m)²" /> ≈ 0,43 N →</>},
          {at: wordOf(3, 'satu'), node: <>F₃₂ = k <Frac n="(2 μC)(3 μC)" d="(0,20 m)²" /> ≈ 1,35 N ←</>},
          {at: wordOf(3, 'totalnya'), node: <>F<Sub>x</Sub> = 0,43 − 1,35 = −0,92 N</>, hl: true},
        ]}
      />
      <Steps
        x={1500}
        y={430}
        t={t}
        op={sB}
        accent={C.gold}
        title="Titik tanpa gaya"
        size={34}
        rows={[
          {at: cue(5) + 0.3, node: <><Frac n="4" d="x²" /> = <Frac n="1" d="(0,30 − x)²" /></>},
          {at: wordOf(5, 'dua', 1), node: <><Frac n="x" d="0,30 − x" /> = 2</>},
          {at: wordOf(5, 'puluh'), node: <>x = 0,20 m dari +4 μC</>, hl: true},
        ]}
      />
      <Steps
        x={1500}
        y={430}
        t={t}
        op={sC}
        accent={C.force}
        title="Superposisi dua dimensi"
        size={32}
        rows={[
          {at: cue(7) + 0.2, node: <>F<Sub>x</Sub> = −k <Frac n="(2 μC)(3 μC)" d="(0,30 m)²" /> ≈ −0,60 N</>},
          {at: wordOf(7, 'tarikan'), node: <>F<Sub>y</Sub> = +k <Frac n="(2 μC)(4 μC)" d="(0,40 m)²" /> ≈ +0,45 N</>},
          {at: cue(8) + 0.2, node: <>F = √(0,60² + 0,45²) ≈ 0,75 N</>, hl: true},
          {at: wordOf(8, 'derajat'), node: <>θ = arctan <Frac n="0,45" d="0,60" /> ≈ 37°</>, hl: true},
          {at: cue(9) + 0.2, node: <>gaya dijumlahkan sebagai vektor</>},
        ]}
      />
    </AbsoluteFill>
  );
};
