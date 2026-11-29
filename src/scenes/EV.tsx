import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {Board, Charge as Pt, Head, Ion, Plan, Steps, slot} from '../components/elec';
import {Frac, Label, Stage, Sup} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// 12.6 Elektronvolt: muatan e melewati 1 V → 1 eV (= 1,602 × 10⁻¹⁹ J); skala energi kimia dalam eV; hidrogen: U = −27,2 eV,
// K = +13,6 eV, E = −13,6 eV (diagram tingkat); Contoh 12.31 alfa 5 MeV ke inti emas: K awal = U(r_min) → r ≈ 46 fm
// (peta berpikir), lebih jauh dari tepi inti (~7 fm).

const ten = (e: number | string) => (
  <>
    10<Sup>{e}</Sup>
  </>
);

export const EV: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const sA = slot(t, -0.2, cue(2) + 0.1);
  const sB = slot(t, cue(2) - 0.1, cue(4) + 0.1);
  const sC = ramp(t, cue(4) - 0.1, cue(4) + 0.6);

  // A: elektron dipercepat dari pelat 0 V ke 1 V (berulang), meter energi naik ke 1 eV
  const ph = ((t * 0.45) % 1 + 1) % 1;
  const ex = mix(260, 860, ph * ph);

  // B: hidrogen dan diagram energi
  const lv = ramp(t, cue(3) - 0.2, cue(3) + 0.8);
  const ion = ramp(t, wordOf(3, 'terikat') - 0.4, wordOf(3, 'terikat') + 0.8);

  // C: alfa mendekati inti, melambat, berbalik
  const tc = Math.max(0, t - cue(4) - 0.6);
  const period = 6;
  const pc = (tc % period) / period; // 0..1
  const dist = 460 + 400 * Math.abs(Math.cos(Math.PI * pc)) ** 0.8; // skala 10 px/fm: jauh → 46 fm → jauh
  const ax = 300 + dist;
  const ke = (dist - 460) / 400;

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* A */}
        <g opacity={sA}>
          <rect x={220} y={300} width={20} height={340} rx={6} fill={C.pot} opacity={0.85} />
          <rect x={880} y={300} width={20} height={340} rx={6} fill={C.heat} opacity={0.85} />
          <Label x={230} y={270} size={28} color={C.pot} font="mono">0 V</Label>
          <Label x={890} y={270} size={28} color={C.heat} font="mono">1 V</Label>
          <Pt x={ex} y={470} r={18} sign={-1} t={t} op={Math.min(1, ph * 8) * (1 - Math.max(0, ph - 0.92) * 12)} />
          {/* meter energi */}
          <rect x={300} y={720} width={520} height={30} rx={15} fill="#1b2550" stroke={C.faint} strokeWidth={2} />
          <rect x={300} y={720} width={520 * ph * ph} height={30} rx={15} fill={C.kin} />
          <Label x={560} y={790} size={30} color={C.kin} font="mono">
            {`K = ${(ph * ph).toFixed(2).replace('.', ',')} eV`}
          </Label>
        </g>

        {/* B: hidrogen + tingkat energi */}
        <g opacity={sB}>
          <circle cx={380} cy={470} r={200} fill="none" stroke={C.pot} strokeOpacity={0.35} strokeWidth={2} strokeDasharray="5 8" />
          <Pt x={380} y={470} r={28} sign={1} t={t} />
          <Pt x={380 + 200 * Math.cos(t * 1.4)} y={470 + 200 * Math.sin(t * 1.4)} r={16} sign={-1} t={t} op={1 - ion * 0.7} />
          <Label x={380} y={720} size={24} color={C.muted} font="mono">r = 0,0529 nm</Label>
          {/* diagram energi */}
          <g transform="translate(720 0)">
            <line x1={0} y1={200} x2={0} y2={820} stroke={C.faint} strokeWidth={2} />
            <line x1={0} y1={260} x2={360} y2={260} stroke={C.muted} strokeWidth={2} strokeDasharray="6 6" />
            <Label x={370} y={260} size={22} color={C.muted} anchor="start" font="mono">0 eV</Label>
            <line x1={40} y1={260 + 27.2 * 20} x2={160} y2={260 + 27.2 * 20} stroke={C.spr} strokeWidth={4} />
            <Label x={100} y={260 + 27.2 * 20 + 30} size={22} color={C.spr} font="mono">U = −27,2 eV</Label>
            <g opacity={lv}>
              <line x1={200} y1={260 + 13.6 * 20} x2={330} y2={260 + 13.6 * 20} stroke={C.gold} strokeWidth={6} />
              <Label x={265} y={260 + 13.6 * 20 + 32} size={22} color={C.gold} font="mono">E = −13,6 eV</Label>
              <line x1={100} y1={260 + 27.2 * 20} x2={100} y2={260 + 13.6 * 20 + 10} stroke={C.kin} strokeWidth={4} />
              <Head x={100} y={260 + 13.6 * 20 + 4} ang={-90} color={C.kin} s={10} />
              <Label x={110} y={260 + 20 * 20} size={22} color={C.kin} anchor="start" font="mono">+K = 13,6</Label>
            </g>
            <g opacity={ion}>
              <line x1={265} y1={260 + 13.6 * 20 - 10} x2={265} y2={270} stroke={C.cyan} strokeWidth={4} />
              <Head x={265} y={266} ang={-90} color={C.cyan} s={10} />
              <Label x={275} y={260 + 7 * 20} size={22} color={C.cyan} anchor="start" font="mono">ionisasi 13,6 eV</Label>
            </g>
          </g>
        </g>

        {/* C: alfa ke inti emas */}
        <g opacity={sC}>
          <circle cx={300} cy={470} r={70} fill="#c8962e" opacity={0.3} />
          {Array.from({length: 24}, (_, k) => {
            const a = k * 2.4;
            const rr = 60 * Math.sqrt((k + 0.5) / 24);
            return <circle key={k} cx={300 + rr * Math.cos(a)} cy={470 + rr * Math.sin(a)} r={10} fill={k % 2 ? C.heat : '#9aa4c4'} />;
          })}
          <Label x={300} y={580} size={22} color={C.gold} font="mono">Au, tepi ≈ 7 fm</Label>
          <Ion x={ax} y={470} r={26} label="α" color={C.kin} t={t} />
          <line x1={300} y1={540} x2={300 + 460} y2={540} stroke={C.gold} strokeWidth={2} opacity={ramp(t, wordOf(5, 'empat'), wordOf(5, 'empat') + 0.6)} />
          <Label x={530} y={515} size={22} color={C.gold} font="mono" opacity={ramp(t, wordOf(5, 'empat'), wordOf(5, 'empat') + 0.6)}>
            r min ≈ 46 fm
          </Label>
          {/* batang K dan U */}
          <g transform="translate(260 760)">
            <rect x={0} y={-30} width={420 * ke} height={26} rx={8} fill={C.kin} />
            <rect x={0} y={10} width={420 * (1 - ke)} height={26} rx={8} fill={C.spr} />
            <Label x={-10} y={-17} size={22} color={C.kin} anchor="end" font="mono">K</Label>
            <Label x={-10} y={23} size={22} color={C.spr} anchor="end" font="mono">U</Label>
          </g>
        </g>
      </Stage>

      <Board
        t={t}
        op={sA}
        title="Elektronvolt"
        accent={C.kin}
        items={[
          {at: wordOf(0, 'satu', 1), node: <>e melewati 1 V → 1 eV</>, color: C.kin},
          {at: wordOf(1, 'Nilainya'), node: <>1 eV = 1,602 × {ten('−19')} J</>, color: C.gold},
          {at: wordOf(1, 'ikatan'), node: <>pas untuk energi ikatan & ionisasi</>, color: C.spr},
        ]}
      />
      <Steps
        x={1490}
        y={480}
        t={t}
        op={sB}
        accent={C.spr}
        title="Energi atom hidrogen"
        size={31}
        rows={[
          {at: cue(2) + 0.3, node: <>U = −<Frac n="k e²" d="r" /> = −<Frac n="1,440 eV·nm" d="0,0529 nm" /></>},
          {at: wordOf(2, 'minus'), node: <>U ≈ −27,2 eV</>, hl: true},
          {at: cue(3) + 0.2, node: <>K = ½|U| = 13,6 eV</>},
          {at: wordOf(3, 'Totalnya'), node: <>E = K + U ≈ −13,6 eV (terikat)</>, hl: true},
        ]}
      />
      <Stage>
        <Plan
          t={t}
          op={sC}
          title="PETA BERPIKIR"
          nodes={[
            {id: 'r', label: 'jarak terdekat r', value: '≈ 46 fm', x: 1500, y: 220, ask: wordOf(4, 'Ditanya'), solve: wordOf(5, 'empat'), w: 240},
            {id: 'E', label: 'kekekalan energi', value: 'K awal = U(r)', x: 1500, y: 360, ask: wordOf(4, 'energi'), given: true, w: 260},
            {id: 'K', label: 'K awal', value: '5 MeV', x: 1340, y: 490, ask: wordOf(4, 'terdekat'), given: true},
            {id: 'U', label: 'U(r)', value: 'k(2e)(79e)/r', x: 1660, y: 490, ask: wordOf(4, 'potensial'), given: true, w: 220},
          ]}
          edges={[
            ['E', 'r'],
            ['K', 'E'],
            ['U', 'E'],
          ]}
        />
      </Stage>
      <Steps
        x={1500}
        y={730}
        t={t}
        op={sC}
        accent={C.kin}
        size={30}
        rows={[
          {at: cue(5) + 0.2, node: <>5 × {ten(6)} eV = <Frac n="(1,440 eV·nm)(2)(79)" d="r" /></>},
          {at: wordOf(5, 'Balik'), node: <>r ≈ 4,6 × {ten('−5')} nm = 46 fm</>, hl: true},
        ]}
      />
    </AbsoluteFill>
  );
};
