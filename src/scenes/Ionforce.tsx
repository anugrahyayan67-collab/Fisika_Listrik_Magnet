import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp} from '../anim';
import {Charge as Pt, FieldLines, Head, Ion, Plan, Steps, fieldLines, slot, type Q} from '../components/elec';
import {Frac, Label, Sqrt, Stage, Sup} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// 12.2 Contoh 12.9 (dua bola bertali: F = mg tan θ, r = 2L sin θ → |q| ≈ 0,11 µC) dan 12.10 (pasangan Na⁺–Cl⁻
// 0,236 nm → 4,1 nN ≈ 10¹⁶ × berat ion). Diagram gaya pada bola kanan: berat, tegangan, gaya listrik.

const ten = (e: number | string) => (
  <>
    10<Sup>{e}</Sup>
  </>
);
const PX = 620;
const PY = 170;
const LEN = 480;

export const Ionforce: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const sA = slot(t, -0.2, cue(5) + 0.1);
  const sB = ramp(t, cue(5) - 0.1, cue(5) + 0.6);

  // A: dua bola menyimpang 10° (bergoyang halus saat mencapai setimbang)
  const open = ramp(t, 0.4, cue(0) + 2.4, BACK);
  const th = ((10 * open + 0.6 * Math.sin(t * 1.9) * open) * Math.PI) / 180;
  const bxL = PX - LEN * Math.sin(th);
  const bxR = PX + LEN * Math.sin(th);
  const by = PY + LEN * Math.cos(th);
  const fbd = ramp(t, cue(2) - 0.2, cue(2) + 0.8);
  const qs: Q[] = [
    {p: [bxL, by], q: 1},
    {p: [bxR, by], q: 1},
  ];
  const lines = [...fieldLines(qs, 0, 12, {box: [60, 1180, 150, 880], r0: 26}), ...fieldLines(qs, 1, 12, {box: [60, 1180, 150, 880], r0: 26})];

  // B: pasangan ion Na⁺–Cl⁻, zoom dari kristal kecil ke pasangan
  const zoom = ramp(t, cue(5) + 0.2, cue(5) + 2.2, EASE_IN_OUT);
  const ia = PX - 210;
  const ib = PX + 210;
  const qI: Q[] = [
    {p: [ia, 470], q: 1},
    {p: [ib, 470], q: -1},
  ];
  const linesI = fieldLines(qI, 0, 16, {box: [60, 1180, 150, 880], r0: 60});
  const pull = ramp(t, cue(6) + 0.2, cue(6) + 1.0);
  const wt = ramp(t, cue(7) + 0.2, cue(7) + 1.2);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* A */}
        <g opacity={sA}>
          <FieldLines lines={lines} p={ramp(t, cue(0) + 1, cue(0) + 2.6)} t={t} op={0.55} />
          <line x1={PX - 160} y1={PY} x2={PX + 160} y2={PY} stroke={C.faint} strokeWidth={7} strokeLinecap="round" />
          <line x1={PX} y1={PY} x2={bxL} y2={by} stroke="#c8cfe6" strokeWidth={2.5} />
          <line x1={PX} y1={PY} x2={bxR} y2={by} stroke="#c8cfe6" strokeWidth={2.5} />
          <line x1={PX} y1={PY} x2={PX} y2={by + 40} stroke={C.muted} strokeWidth={2} strokeDasharray="6 8" />
          <path d={`M ${PX} ${PY + 150} A 150 150 0 0 0 ${PX + 150 * Math.sin(th)} ${PY + 150 * Math.cos(th)}`} fill="none" stroke={C.gold} strokeWidth={3} opacity={open} />
          <Label x={PX + 48} y={PY + 175} size={26} color={C.gold} opacity={open}>
            θ = 10°
          </Label>
          <Label x={PX + 150} y={PY + 260} size={24} color={C.muted} font="mono" opacity={ramp(t, cue(1), cue(1) + 0.5)}>
            L = 0,50 m
          </Label>
          <Pt x={bxL} y={by} r={26} sign={1} t={t} />
          <Pt x={bxR} y={by} r={26} sign={1} t={t} />
          <Label x={bxL} y={by + 52} size={22} color={C.muted} font="mono" opacity={ramp(t, cue(1), cue(1) + 0.5)}>
            2,0 g
          </Label>
          {/* diagram gaya pada bola kanan */}
          <g opacity={fbd}>
            <line x1={bxR} y1={by} x2={bxR} y2={by + 120} stroke={C.kin} strokeWidth={6} />
            <Head x={bxR} y={by + 126} ang={90} color={C.kin} s={13} />
            <Label x={bxR + 20} y={by + 100} size={28} color={C.kin} anchor="start" font="serif" italic>
              mg
            </Label>
            <line x1={bxR} y1={by} x2={bxR + 150 * Math.tan(th) * 1.6 + 60} y2={by} stroke={C.force} strokeWidth={6} />
            <Head x={bxR + 150 * Math.tan(th) * 1.6 + 66} y={by} ang={0} color={C.force} s={13} />
            <Label x={bxR + 120} y={by - 26} size={28} color={C.force} font="serif" italic>
              F
            </Label>
            <line x1={bxR} y1={by} x2={bxR - 170 * Math.sin(th)} y2={by - 170 * Math.cos(th)} stroke={C.cyan} strokeWidth={6} />
            <Head x={bxR - 176 * Math.sin(th)} y={by - 176 * Math.cos(th)} ang={-90 - (th * 180) / Math.PI} color={C.cyan} s={13} />
            <Label x={bxR + 30} y={by - 150} size={28} color={C.cyan} font="serif" italic anchor="start">
              T
            </Label>
          </g>
          {/* jarak r */}
          <g opacity={ramp(t, wordOf(3, 'geometri') - 0.2, wordOf(3, 'geometri') + 0.6)}>
            <line x1={bxL} y1={by + 160} x2={bxR} y2={by + 160} stroke={C.ink} strokeWidth={2.5} />
            <Label x={PX} y={by + 192} size={26} color={C.ink} font="mono">
              r = 2L sin θ ≈ 0,174 m
            </Label>
          </g>
        </g>

        {/* B: pasangan ion */}
        <g opacity={sB}>
          <g opacity={1 - zoom} transform={`translate(${PX} 470) scale(${mix(1, 3, zoom)}) translate(${-PX} -470)`}>
            {Array.from({length: 25}, (_, k) => {
              const i = (k % 5) - 2;
              const j = Math.floor(k / 5) - 2;
              const na = (i + j) % 2 === 0;
              return <Ion key={k} x={PX + i * 60} y={470 + j * 60} r={na ? 16 : 24} label="" color={na ? C.work : C.spr} t={t} />;
            })}
          </g>
          <g opacity={zoom}>
            <FieldLines lines={linesI} p={ramp(t, cue(5) + 1.6, cue(5) + 3.2)} t={t} op={0.7} />
            <Ion x={ia} y={470} r={52} label="Na⁺" color={C.work} t={t} />
            <Ion x={ib} y={470} r={70} label="Cl⁻" color={C.spr} t={t} />
            <line x1={ia} y1={600} x2={ib} y2={600} stroke={C.ink} strokeWidth={2.5} />
            <Label x={PX} y={632} size={28} color={C.ink} font="mono">
              r = 0,236 nm
            </Label>
            <g opacity={pull}>
              <line x1={ia + 60} y1={470} x2={ia + 150} y2={470} stroke={C.force} strokeWidth={7} />
              <Head x={ia + 156} y={470} ang={0} color={C.force} s={15} />
              <line x1={ib - 78} y1={470} x2={ib - 150} y2={470} stroke={C.force} strokeWidth={7} />
              <Head x={ib - 156} y={470} ang={180} color={C.force} s={15} />
            </g>
            {/* perbandingan dengan berat ion: batang panjang vs titik */}
            <g opacity={wt}>
              <rect x={200} y={730} width={840} height={30} rx={15} fill={C.force} opacity={0.85} />
              <Label x={210} y={710} size={24} color={C.force} anchor="start">
                gaya listrik 4,1 nN
              </Label>
              <circle cx={204} cy={800} r={3} fill={C.kin} />
              <Label x={220} y={800} size={24} color={C.kin} anchor="start">
                berat ion Na⁺ (10¹⁶ kali lebih kecil)
              </Label>
            </g>
          </g>
        </g>
        <Plan
          t={t}
          op={sA}
          title="PETA BERPIKIR"
          nodes={[
            {id: 'q', label: 'muatan q', value: '0,11 μC', x: 1500, y: 230, ask: wordOf(0, 'Ditanya'), solve: wordOf(4, 'akar') + 0.4},
            {id: 'F', label: 'gaya F', value: '3,46 mN', x: 1340, y: 370, ask: wordOf(0, 'butuh'), solve: wordOf(3, 'tiga')},
            {id: 'r', label: 'jarak r', value: '0,174 m', x: 1660, y: 370, ask: wordOf(0, 'butuh') + 0.3, solve: wordOf(3, 'nol')},
            {id: 'm', label: 'seimbang', value: 'm, g, θ', x: 1340, y: 500, ask: wordOf(2, 'keseimbangan'), given: true},
            {id: 'g', label: 'geometri', value: 'L, θ', x: 1660, y: 500, ask: wordOf(3, 'geometri'), given: true},
          ]}
          edges={[
            ['F', 'q'],
            ['r', 'q'],
            ['m', 'F'],
            ['g', 'r'],
          ]}
        />
      </Stage>

      <Steps
        x={1500}
        y={720}
        t={t}
        op={sA}
        accent={C.force}
        size={30}
        rows={[
          {at: wordOf(2, 'tangen'), node: <>F = mg tan θ = (0,0020)(9,8) tan 10°</>},
          {at: wordOf(3, 'tiga'), node: <>F ≈ 3,46 × {ten('−3')} N</>},
          {at: wordOf(3, 'tiga') + 0.8, label: 'jarak', node: <>r = 2L sin θ ≈ 0,174 m</>},
          {at: wordOf(4, 'akar'), node: <>|q| = <Sqrt><Frac n="F r²" d="k" /></Sqrt> ≈ 1,1 × {ten('−7')} C</>, hl: true},
        ]}
      />
      <Steps
        x={1500}
        y={430}
        t={t}
        op={sB}
        accent={C.work}
        title="Contoh: gaya antara dua ion"
        size={32}
        rows={[
          {at: cue(5) + 0.4, node: <>Na⁺ (+e), Cl⁻ (−e)</>},
          {at: wordOf(5, 'jarak'), node: <>r = 0,236 nm = 2,36 × {ten('−10')} m</>},
          {at: cue(6) + 0.2, node: <>F = <Frac n="k e²" d="r²" /></>},
          {at: wordOf(6, 'empat'), node: <>F ≈ 4,1 × {ten('−9')} N = 4,1 nN</>, hl: true},
          {at: cue(7) + 0.3, node: <>berat Na⁺ = mg ≈ 3,7 × {ten('−25')} N</>},
          {at: wordOf(7, 'enam'), node: <><Frac n="F" d="mg" /> ≈ {ten(16)}</>, hl: true},
        ]}
      />
    </AbsoluteFill>
  );
};
