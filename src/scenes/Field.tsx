import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp} from '../anim';
import {Board, Charge as Pt, FieldLines, Head, Plan, Steps, Tag, efield, fieldLines, slot, type Q} from '../components/elec';
import {Frac, Label, Stage, Sup} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// 12.3 Dari gaya ke medan: teka-teki aksi dari jauh → medan sebagai sifat ruang (kisi panah dihitung dari Coulomb)
// → muatan uji (2q₀ → 2F, E tetap) → arah (negatif berlawanan) → E = kQ/r² → contoh 500 N/C (peta berpikir)
// → gaya pada elektron → superposisi dua muatan ±6 nC (garis medan dihitung).

const ten = (e: number | string) => (
  <>
    10<Sup>{e}</Sup>
  </>
);
const SX = 360;
const SY = 480;

const ArrowV: React.FC<{x: number; y: number; dx: number; dy: number; color: string; w?: number; op?: number}> = ({x, y, dx, dy, color, w = 6, op = 1}) => {
  const L = Math.hypot(dx, dy);
  if (L < 3 || op <= 0.001) return null;
  return (
    <g opacity={op}>
      <line x1={x} y1={y} x2={x + dx * (1 - 12 / Math.max(L, 13))} y2={y + dy * (1 - 12 / Math.max(L, 13))} stroke={color} strokeWidth={w} strokeLinecap="round" />
      <Head x={x + dx} y={y + dy} ang={(Math.atan2(dy, dx) * 180) / Math.PI} color={color} s={w * 2.1} />
    </g>
  );
};

export const Field: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const sA = slot(t, -0.2, cue(8) + 0.1);
  const sB = ramp(t, cue(8) - 0.1, cue(8) + 0.6);

  // kisi panah medan dari +Q (panjang ∝ 1/r², dibatasi)
  const grid = ramp(t, cue(1) + 0.2, cue(1) + 2.2);
  const qs: Q[] = [{p: [SX, SY], q: 1}];
  const arrows: {x: number; y: number; dx: number; dy: number; d: number}[] = [];
  for (let gx = 120; gx <= 1140; gx += 85) {
    for (let gy = 200; gy <= 830; gy += 85) {
      const r = Math.hypot(gx - SX, gy - SY);
      if (r < 90) continue;
      const [ex, ey] = efield(qs, gx, gy);
      const m = Math.hypot(ex, ey);
      const len = Math.min(62, 40 * 160 * 160 * m);
      arrows.push({x: gx, y: gy, dx: (ex / m) * len, dy: (ey / m) * len, d: r});
    }
  }

  // muatan uji mengitari sumber pada r = 300 px
  const th = 0.35 + 0.3 * Math.sin(t * 0.5);
  const tx = SX + 300 * Math.cos(th);
  const ty = SY + 300 * Math.sin(th);
  const qIn = ramp(t, cue(2) - 0.2, cue(2) + 0.6);
  const dbl = ramp(t, cue(3) - 0.1, cue(3) + 0.9, BACK);
  const F0 = 70;
  const neg = ramp(t, wordOf(4, 'negatif') - 0.3, wordOf(4, 'negatif') + 0.5);
  const nx = SX + 300 * Math.cos(th + 2.4);
  const ny = SY + 300 * Math.sin(th + 2.4);

  // contoh: titik P pada 30 cm (di layar 300 px) di kanan sumber
  const ex6 = ramp(t, cue(6) - 0.2, cue(6) + 0.6);
  const elec = ramp(t, cue(7) - 0.2, cue(7) + 0.6);

  // B: dua muatan ±6 nC
  const qB: Q[] = [
    {p: [380, SY], q: 1},
    {p: [880, SY], q: -1},
  ];
  const linesB = fieldLines(qB, 0, 18, {box: [60, 1180, 150, 880]});

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <g opacity={sA}>
          {/* kisi panah medan */}
          {arrows.map((a, i) => {
            const pop = ramp(t, cue(1) + 0.2 + a.d / 900, cue(1) + 0.8 + a.d / 900);
            const pulse = 0.75 + 0.25 * Math.sin(t * 2 - a.d * 0.012);
            return <ArrowV key={i} x={a.x - a.dx / 2} y={a.y - a.dy / 2} dx={a.dx} dy={a.dy} color={C.force} w={3.5} op={grid * pop * 0.65 * pulse} />;
          })}
          {/* teka-teki: muatan kedua di seberang ruang kosong */}
          <g opacity={1 - grid}>
            <Pt x={900} y={SY} r={30} sign={1} t={t} />
            <Label x={630} y={SY - 30} size={60} color={C.muted} weight={700}>
              ?
            </Label>
            <line x1={420} y1={SY} x2={850} y2={SY} stroke={C.muted} strokeWidth={2} strokeDasharray="6 10" />
          </g>
          <Pt x={SX} y={SY} r={44} sign={1} t={t} />
          <Label x={SX} y={SY + 80} size={28} color={C.heat} font="serif" italic>
            +Q
          </Label>

          {/* muatan uji dan gaya */}
          <g opacity={qIn * (1 - ex6)}>
            <Pt x={tx} y={ty} r={mix(14, 20, dbl)} sign={1} t={t} glow={false} />
            <ArrowV x={tx} y={ty} dx={Math.cos(th) * F0 * (1 + dbl)} dy={Math.sin(th) * F0 * (1 + dbl)} color={C.force} w={6} />
            {[0, 1].map((m) => (
              <g key={m} opacity={m ? dbl : 1 - dbl}>
                <Label x={tx + 40} y={ty - 40} size={26} color={C.heat} font="serif" italic>
                  {m ? '2q₀' : 'q₀'}
                </Label>
                <Label x={tx + Math.cos(th) * (F0 * (1 + dbl) + 40)} y={ty + Math.sin(th) * (F0 * (1 + dbl) + 40)} size={26} color={C.force} font="serif" italic>
                  {m ? '2F' : 'F'}
                </Label>
              </g>
            ))}
          </g>
          <g opacity={neg * (1 - ex6)}>
            <Pt x={nx} y={ny} r={16} sign={-1} t={t} glow={false} />
            <ArrowV x={nx} y={ny} dx={-Math.cos(th + 2.4) * F0} dy={-Math.sin(th + 2.4) * F0} color={C.pot} w={6} />
          </g>

          {/* contoh: titik P, penggaris 30 cm, elektron */}
          <g opacity={ex6}>
            <line x1={SX} y1={SY + 130} x2={SX + 300} y2={SY + 130} stroke={C.ink} strokeWidth={2.5} />
            <line x1={SX + 300} y1={SY + 115} x2={SX + 300} y2={SY + 145} stroke={C.ink} strokeWidth={2.5} />
            <Label x={SX + 150} y={SY + 165} size={28} color={C.ink} font="mono">
              r = 30 cm
            </Label>
            <circle cx={SX + 300} cy={SY} r={10 + 3 * Math.sin(t * 4)} fill="none" stroke={C.gold} strokeWidth={3} />
            <Label x={SX + 300} y={SY - 40} size={28} color={C.gold} font="serif" italic>
              P
            </Label>
            <ArrowV x={SX + 300} y={SY} dx={110} dy={0} color={C.force} w={7} op={1 - elec * 0.4} />
            <Tag x={SX + 470} y={SY - 70} text="E ≈ 500 N/C" color={C.force} op={ramp(t, wordOf(6, 'ratus') - 0.3, wordOf(6, 'Hasilnya') + 0.8)} size={26} />
            <g opacity={elec}>
              <Pt x={SX + 300} y={SY + 60} r={14} sign={-1} t={t} />
              <ArrowV x={SX + 300} y={SY + 60} dx={-110} dy={0} color={C.pot} w={7} />
              <Tag x={SX + 470} y={SY + 60} text="F = eE ← sumber" color={C.pot} size={24} />
            </g>
          </g>
        </g>

        {/* B: dua muatan berlawanan, titik tengah */}
        <g opacity={sB}>
          <FieldLines lines={linesB} p={ramp(t, cue(8), cue(8) + 1.6)} t={t} op={0.8} />
          <Pt x={380} y={SY} r={36} sign={1} t={t} />
          <Pt x={880} y={SY} r={36} sign={-1} t={t} />
          <Tag x={380} y={SY - 84} text="+6 nC" color={C.heat} />
          <Tag x={880} y={SY - 84} text="−6 nC" color={C.pot} />
          {(() => {
            // titik uji menjelajah di antara kedua muatan (panah E₁, E₂ dihitung ∝ 1/r²), lalu berhenti di tengah
            const roam = ramp(t, cue(8) + 1.0, cue(8) + 2.0) * (1 - ramp(t, wordOf(8, 'searah') - 0.8, wordOf(8, 'searah') + 0.4, EASE_IN_OUT));
            const px = 630 + 150 * Math.sin((t - cue(8)) * 0.9) * roam;
            const k = 90 * 250 * 250;
            const e1 = Math.min(200, k / (px - 380) ** 2);
            const e2 = Math.min(200, k / (880 - px) ** 2);
            const on1 = ramp(t, cue(8) + 1.2, cue(8) + 1.8);
            const on2 = ramp(t, cue(8) + 1.8, cue(8) + 2.4);
            return (
              <g>
                <circle cx={px} cy={SY} r={9} fill={C.gold} />
                <ArrowV x={px} y={SY - 24} dx={e1} dy={0} color={C.heat} w={6} op={on1} />
                <ArrowV x={px + e1} y={SY - 24} dx={e2} dy={0} color={C.pot} w={6} op={on2} />
                <ArrowV x={px} y={SY + 30} dx={e1 + e2} dy={0} color={C.gold} w={8} op={ramp(t, wordOf(8, 'searah') - 0.2, wordOf(8, 'searah') + 0.5)} />
              </g>
            );
          })()}
          <Label x={630} y={SY + 160} size={26} color={C.muted} font="mono">
            r = 5,0 cm ke tiap muatan
          </Label>
        </g>
      </Stage>

      <Board
        t={t}
        op={slot(t, 0.3, cue(6) + 0.1)}
        title="Catatan: medan listrik"
        accent={C.force}
        items={[
          {at: wordOf(1, 'medan'), node: <>muatan mengubah ruang: medan</>, color: C.force},
          {at: wordOf(2, 'uji'), node: <>ukur dengan muatan uji kecil q₀</>, color: C.heat},
          {at: wordOf(3, 'Perbandingan', 1), node: <>E = F / q₀ &nbsp;(N/C)</>, color: C.force},
          {at: wordOf(4, 'vektor'), node: <>arah E = arah gaya pada muatan +</>, color: C.force},
          {at: wordOf(4, 'negatif'), node: <>muatan − didorong berlawanan</>, color: C.pot},
          {at: wordOf(5, 'Coulomb'), node: <>muatan titik: E = kQ / r²</>, color: C.gold},
        ]}
      />
      <Stage>
        <Plan
          t={t}
          op={slot(t, cue(6) - 0.1, cue(8) + 0.1)}
          title="PETA BERPIKIR"
          nodes={[
            {id: 'E', label: 'medan E', value: '≈ 500 N/C', x: 1500, y: 230, ask: wordOf(6, 'berapa'), solve: wordOf(6, 'Hasilnya')},
            {id: 'Q', label: 'Q dalam C', value: '5 × 10⁻⁹', x: 1350, y: 370, ask: wordOf(6, 'butuh'), solve: wordOf(6, 'coulomb', 1)},
            {id: 'r', label: 'r dalam m', value: '0,30 m', x: 1650, y: 370, ask: wordOf(6, 'butuh') + 0.3, solve: wordOf(6, 'meter', 1)},
          ]}
          edges={[
            ['Q', 'E'],
            ['r', 'E'],
          ]}
        />
      </Stage>
      <Steps
        x={1500}
        y={660}
        t={t}
        op={slot(t, cue(6) - 0.1, cue(8) + 0.1)}
        accent={C.force}
        size={30}
        rows={[
          {at: wordOf(6, 'Hasilnya') - 0.3, node: <>E = <Frac n={<>(8,99 × {ten(9)})(5 × {ten('−9')})</>} d="(0,30)²" /> ≈ 500 N/C</>, hl: true},
          {at: cue(7) + 0.2, node: <>F = eE = (1,602 × {ten('−19')})(500)</>},
          {at: wordOf(7, 'delapan'), node: <>F ≈ 8,0 × {ten('−17')} N, menuju sumber</>, hl: true},
        ]}
      />
      <Steps
        x={1500}
        y={480}
        t={t}
        op={sB}
        accent={C.gold}
        title="Superposisi medan"
        size={30}
        rows={[
          {at: wordOf(8, 'vektor'), label: 'superposisi', node: <>E = E₁ + E₂ (vektor)</>},
          {at: wordOf(8, 'sepuluh'), label: 'di tengah', node: <>E₁ = E₂ = <Frac n={<>k (6 × {ten('−9')})</>} d="(0,050)²" /></>},
          {at: wordOf(8, 'searah'), node: <>keduanya searah (→)</>},
          {at: wordOf(8, 'totalnya'), node: <>E = 2E₁ ≈ 4,3 × {ten(4)} N/C</>, hl: true},
        ]}
      />
    </AbsoluteFill>
  );
};
