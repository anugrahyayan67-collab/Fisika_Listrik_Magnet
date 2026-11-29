import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {Board, Charge as Pt, FieldLines, Head, fieldLines, slot, type Q} from '../components/elec';
import {Label, Stage} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// 12.3 Dipol: pasangan ± (garis medan dihitung) ↔ molekul air; p = qd (− → +); dalam medan seragam: gaya total 0,
// kopel memutar (τ = pE sin θ, U = −pE cos θ, kurva U(θ)); medan jauh ∝ 1/r³ (grafik log–log); pE ≪ k_BT → hampir acak.

const DX = 560;
const DY = 470;

const Water: React.FC<{x: number; y: number; s: number; a: number; op?: number}> = ({x, y, s, a, op = 1}) => {
  const h = (k: number) => {
    const b = a + (k ? 1 : -1) * 0.912;
    return [x + 70 * s * Math.cos(b), y + 70 * s * Math.sin(b)];
  };
  const [h1x, h1y] = h(0);
  const [h2x, h2y] = h(1);
  return (
    <g opacity={op}>
      <line x1={x} y1={y} x2={h1x} y2={h1y} stroke="#c8cfe6" strokeWidth={10 * s} />
      <line x1={x} y1={y} x2={h2x} y2={h2y} stroke="#c8cfe6" strokeWidth={10 * s} />
      <circle cx={x} cy={y} r={42 * s} fill="#ff6b6b" stroke="#fff" strokeOpacity={0.4} strokeWidth={2} />
      <circle cx={h1x} cy={h1y} r={26 * s} fill="#eef3ff" />
      <circle cx={h2x} cy={h2y} r={26 * s} fill="#eef3ff" />
    </g>
  );
};

export const Dipole: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  // fase: 0–1 pasangan & air, 2–3 dalam medan seragam, 4 medan jauh, 5–6 molekul air acak
  const sA = slot(t, -0.2, cue(2) + 0.1);
  const sB = slot(t, cue(2) - 0.1, cue(4) + 0.1);
  const sC = slot(t, cue(4) - 0.1, cue(5) + 0.1);
  const sD = ramp(t, cue(5) - 0.1, cue(5) + 0.6);

  const qA: Q[] = [
    {p: [DX - 120, DY], q: -1},
    {p: [DX + 120, DY], q: 1},
  ];
  const linesA = fieldLines(qA, 1, 16, {box: [40, 1180, 140, 880]});
  const toWater = ramp(t, wordOf(0, 'air') - 0.3, wordOf(0, 'air') + 1.0, EASE_IN_OUT);
  const pArrow = ramp(t, wordOf(1, 'momen') - 0.2, wordOf(1, 'momen') + 0.6);

  // B: dipol berayun menuju arah medan (teredam), medan ke kanan
  const tb = Math.max(0, t - cue(2) - 0.6);
  const theta = 1.2 * Math.exp(-0.35 * tb) * Math.cos(2.2 * tb) + 0.08 * Math.sin(t * 1.3);
  const L = 150;
  const px = DX + L * Math.cos(theta);
  const py = DY - L * Math.sin(theta);
  const nx = DX - L * Math.cos(theta);
  const ny = DY + L * Math.sin(theta);
  const plotOp = ramp(t, cue(3) - 0.2, cue(3) + 0.6);

  // C: titik ukur menjauh, grafik log-log
  const linesC = fieldLines([{p: [380, DY], q: 1}, {p: [300, DY], q: -1}], 0, 14, {box: [40, 1180, 140, 880], r0: 22});
  const far = ramp(t, cue(4) + 0.3, cue(4) + 3, EASE_IN_OUT);

  // D: banyak molekul air, condong sangat sedikit
  const mols = Array.from({length: 18}, (_, k) => ({
    x: 180 + (k % 6) * 170 + 30 * Math.sin(k * 1.7),
    y: 260 + Math.floor(k / 6) * 210 + 30 * Math.cos(k * 2.3),
    w: 0.6 + 0.5 * ((k * 37) % 10) / 10,
    ph: k * 1.9,
  }));

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* A */}
        <g opacity={sA}>
          <g opacity={1 - toWater}>
            <FieldLines lines={linesA} p={ramp(t, 0.3, cue(0) + 1.6)} t={t} op={0.8} />
            <Pt x={DX - 120} y={DY} r={34} sign={-1} t={t} />
            <Pt x={DX + 120} y={DY} r={34} sign={1} t={t} />
          </g>
          <g opacity={toWater}>
            <Water x={DX} y={DY} s={1.8} a={Math.PI / 2 + 0.05 * Math.sin(t)} />
            <Label x={DX} y={DY - 110} size={30} color={C.pot} font="serif" italic>
              δ−
            </Label>
            <Label x={DX - 120} y={DY + 190} size={30} color={C.heat} font="serif" italic>
              δ+
            </Label>
            <Label x={DX + 120} y={DY + 190} size={30} color={C.heat} font="serif" italic>
              δ+
            </Label>
          </g>
          <g opacity={pArrow}>
            <line x1={DX} y1={DY} x2={DX} y2={DY + 175} stroke={C.gold} strokeWidth={8} />
            <Head x={DX} y={DY + 185} ang={90} color={C.gold} s={18} />
            <Label x={DX + 30} y={DY + 120} size={34} color={C.gold} font="serif" italic anchor="start">
              p
            </Label>
          </g>
        </g>

        {/* B: dipol dalam medan seragam */}
        <g opacity={sB}>
          {Array.from({length: 7}, (_, k) => {
            const y = 220 + k * 90;
            const ph = (((t * 0.3 + k * 0.13) % 1) + 1) % 1;
            return (
              <g key={k}>
                <line x1={100} y1={y} x2={1100} y2={y} stroke={C.force} strokeOpacity={0.35} strokeWidth={2.4} />
                <Head x={1100} y={y} ang={0} color={C.force} s={10} />
                <circle cx={100 + 1000 * ph} cy={y} r={3.5} fill="#fff" opacity={0.7 * Math.min(1, ph * 6) * (1 - ph)} />
              </g>
            );
          })}
          <Label x={1080} y={180} size={30} color={C.force} font="serif" italic>
            E
          </Label>
          <line x1={nx} y1={ny} x2={px} y2={py} stroke="#c8cfe6" strokeWidth={5} />
          <Pt x={nx} y={ny} r={30} sign={-1} t={t} />
          <Pt x={px} y={py} r={30} sign={1} t={t} />
          {/* gaya pada kedua ujung: sama besar, berlawanan */}
          <line x1={px} y1={py} x2={px + 110} y2={py} stroke={C.force} strokeWidth={6} />
          <Head x={px + 116} y={py} ang={0} color={C.force} s={13} />
          <line x1={nx} y1={ny} x2={nx - 110} y2={ny} stroke={C.force} strokeWidth={6} />
          <Head x={nx - 116} y={ny} ang={180} color={C.force} s={13} />
          <path d={`M ${DX + 200} ${DY - 60} A 210 210 0 0 1 ${DX + 200} ${DY + 60}`} fill="none" stroke={C.gold} strokeWidth={4} opacity={0.4 + 0.6 * Math.min(1, Math.abs(theta))} />
          <Label x={DX} y={DY + 280} size={28} color={C.muted}>
            gaya total nol, tetapi ada kopel yang memutar
          </Label>
          {/* kurva U(θ) */}
          <g opacity={plotOp} transform="translate(1230 720) scale(1 0.8)">
            <line x1={0} y1={0} x2={520} y2={0} stroke={C.faint} strokeWidth={2} />
            <line x1={260} y1={-130} x2={260} y2={130} stroke={C.faint} strokeWidth={2} />
            <path d={Array.from({length: 61}, (_, i) => {
              const a = -Math.PI + (2 * Math.PI * i) / 60;
              return `${i ? 'L' : 'M'}${(260 + (a / Math.PI) * 240).toFixed(1)},${(-(-Math.cos(a)) * 100).toFixed(1)}`;
            }).join(' ')} fill="none" stroke={C.spr} strokeWidth={4} />
            <circle cx={260 + (theta / Math.PI) * 240} cy={Math.cos(theta) * 100} r={10} fill={C.gold} />
            <Label x={500} y={-110} size={24} color={C.spr} font="serif" italic>
              U(θ)
            </Label>
            <Label x={260} y={150} size={22} color={C.muted} font="mono">
              lembah: θ = 0 (searah medan)
            </Label>
          </g>
        </g>

        {/* C: medan jauh 1/r³ */}
        <g opacity={sC}>
          <FieldLines lines={linesC} p={1} t={t} op={0.7} />
          <Pt x={300} y={DY} r={22} sign={-1} t={t} />
          <Pt x={380} y={DY} r={22} sign={1} t={t} />
          <circle cx={mix(520, 1080, far)} cy={DY} r={10} fill={C.gold} />
          <line x1={500} y1={DY + 60} x2={mix(520, 1080, far)} y2={DY + 60} stroke={C.ink} strokeWidth={2} />
          <Label x={mix(520, 1080, far) - 20} y={DY + 95} size={26} color={C.ink} font="serif" italic>
            r
          </Label>
          <g transform="translate(1230 840) scale(1 0.8)">
            <line x1={0} y1={0} x2={520} y2={0} stroke={C.faint} strokeWidth={2} />
            <line x1={0} y1={0} x2={0} y2={-300} stroke={C.faint} strokeWidth={2} />
            <line x1={20} y1={-280} x2={480} y2={-40} stroke={C.heat} strokeWidth={4} />
            <line x1={20} y1={-280} x2={330} y2={-10} stroke={C.gold} strokeWidth={4} />
            <Label x={420} y={-90} size={24} color={C.heat} anchor="start">
              muatan: 1/r²
            </Label>
            <Label x={250} y={-40} size={24} color={C.gold} anchor="end">
              dipol: 1/r³
            </Label>
            <Label x={260} y={34} size={22} color={C.muted} font="mono">
              log r →
            </Label>
          </g>
        </g>

        {/* D: molekul air hampir acak */}
        <g opacity={sD}>
          {Array.from({length: 4}, (_, k) => (
            <g key={k}>
              <line x1={100} y1={230 + k * 170} x2={1120} y2={230 + k * 170} stroke={C.force} strokeOpacity={0.18} strokeWidth={2} />
              <Head x={1120} y={230 + k * 170} ang={0} color={C.force} s={8} op={0.4} />
            </g>
          ))}
          {mols.map((m, i) => {
            const ang = m.ph + t * m.w * 1.6 + 0.15 * Math.sin(t * 0.7 + i);
            return <Water key={i} x={m.x} y={m.y} s={0.62} a={ang} />;
          })}
          <g transform="translate(1250 650)" opacity={ramp(t, wordOf(5, 'energi') - 0.2, wordOf(5, 'energi') + 0.6)}>
            <rect x={0} y={0} width={480} height={34} rx={8} fill={C.heat} opacity={0.8} />
            <text x={0} y={-14} fontFamily="Inter" fontSize={24} fill={C.heat}>
              energi termal k<tspan baselineShift="sub" fontSize={16}>B</tspan>T
            </text>
            <rect x={0} y={90} width={Math.max(3, 480 * 0.0015)} height={34} fill={C.gold} />
            <text x={0} y={76} fontFamily="Inter" fontSize={24} fill={C.gold}>
              energi penjajaran pE ≈ 0,0015 k<tspan baselineShift="sub" fontSize={16}>B</tspan>T
            </text>
          </g>
        </g>
      </Stage>

      <Board
        t={t}
        op={1}
        y={330}
        title="Catatan: dipol listrik"
        accent={C.gold}
        size={27}
        items={[
          {at: wordOf(0, 'dipol'), node: <>dipol: +q dan −q terpisah d</>, color: C.gold},
          {at: wordOf(1, 'momen'), node: <>p = q d, arah − → + (C·m, debye)</>, color: C.gold},
          {at: wordOf(2, 'nol'), node: <>medan seragam: ΣF = 0, ada kopel</>, color: C.force},
          {at: wordOf(3, 'Torsinya'), node: <>τ = pE sin θ,&nbsp; U = −pE cos θ</>, color: C.spr},
          {at: wordOf(4, 'tiga'), node: <>medan jauh dipol ∝ 1/r³</>, color: C.heat},
          {at: wordOf(6, 'acak'), node: <>air di medan 10⁶ N/C: hampir acak</>, color: C.pot},
        ]}
      />
    </AbsoluteFill>
  );
};
