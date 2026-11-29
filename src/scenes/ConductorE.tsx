import React from 'react';
import {AbsoluteFill, interpolateColors} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {Board, Charge as Pt, Head, Plan, Steps, slot} from '../components/elec';
import {Frac, Label, Stage, Sup} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// 12.5 Konduktor dalam kesetimbangan: logam dalam medan (elektron bergeser ke kiri, sisi kanan +), medan induksi melawan
// → E = 0 di dalam; muatan di permukaan, medan luar ⟂ permukaan; sangkar Faraday; Contoh 12.25 muatan maksimum bola
// (E_tembus ≈ 3 × 10⁶ N/C, R = 10 cm → Q ≈ 3,3 µC) dengan peta berpikir.

const ten = (e: number | string) => (
  <>
    10<Sup>{e}</Sup>
  </>
);
const BX0 = 400;
const BX1 = 820;
const BY0 = 300;
const BY1 = 660;

export const ConductorE: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const sA = slot(t, -0.2, cue(4) + 0.1);
  const sB = slot(t, cue(4) - 0.1, cue(5) + 0.1);
  const sC = ramp(t, cue(5) - 0.1, cue(5) + 0.6);

  const shift = ramp(t, cue(0) + 0.6, cue(1) + 1.5, EASE_IN_OUT); // pemisahan muatan
  const ind = ramp(t, cue(1) - 0.2, cue(1) + 1.5);
  const inside = 1 - ind; // panjang relatif medan total di dalam
  const surf = ramp(t, cue(3) - 0.2, cue(3) + 0.8);

  // C: bola diberi muatan bertahap sampai ambang
  const charge = ramp(t, cue(5) + 0.3, cue(6) + 3, EASE_IN_OUT);
  const spark = Math.max(0, charge - 0.95) * 20;

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* A: blok logam dalam medan */}
        <g opacity={sA}>
          {Array.from({length: 9}, (_, k) => {
            const y = 230 + k * 62;
            const inBox = y > BY0 && y < BY1;
            const ph = (((t * 0.35 + k * 0.13) % 1) + 1) % 1;
            return (
              <g key={k}>
                <line x1={90} y1={y} x2={inBox ? BX0 : 1130} y2={y} stroke={C.force} strokeOpacity={0.5} strokeWidth={2.4} />
                {inBox ? <line x1={BX1} y1={y} x2={1130} y2={y} stroke={C.force} strokeOpacity={0.5} strokeWidth={2.4} /> : null}
                {inBox ? <line x1={BX0} y1={y} x2={BX1} y2={y} stroke={C.force} strokeOpacity={0.5 * inside} strokeWidth={2.4} /> : null}
                <Head x={1130} y={y} ang={0} color={C.force} s={9} />
                <circle cx={90 + 1040 * ph} cy={y} r={3.5} fill="#fff" opacity={(inBox && 90 + 1040 * ph > BX0 && 90 + 1040 * ph < BX1 ? inside : 1) * 0.7 * Math.min(1, ph * 6) * (1 - ph)} />
              </g>
            );
          })}
          <rect x={BX0} y={BY0} width={BX1 - BX0} height={BY1 - BY0} rx={30} fill="#3a4672" opacity={0.85} stroke={interpolateColors(Math.min(1, Math.max(0, surf)), [0, 1], ['#c8cfe6', C.gold])} strokeWidth={3 + 2 * surf} />
          {/* ion + tetap, elektron bergeser ke kiri */}
          {Array.from({length: 20}, (_, k) => {
            const cx = BX0 + 60 + (k % 5) * 75;
            const cy = BY0 + 50 + Math.floor(k / 5) * 85;
            const ex = mix(cx + 18, BX0 + 22 + (k % 2) * 16, shift) + 3 * Math.sin(t * 5 + k);
            const ey = mix(cy, BY0 + 30 + k * 15, shift);
            const rightEdge = k % 5 === 4;
            return (
              <g key={k}>
                <Pt x={cx} y={cy} r={11} sign={1} t={t} glow={false} op={rightEdge ? 1 : 0.35 + 0.65 * (1 - shift)} />
                <Pt x={ex} y={ey} r={9} sign={-1} t={t} glow={false} />
              </g>
            );
          })}
          {/* medan induksi berlawanan */}
          <g opacity={ind * (1 - surf * 0.6)}>
            {[0, 1, 2].map((k) => (
              <g key={k}>
                <line x1={BX1 - 70} y1={BY0 + 100 + k * 90} x2={BX0 + 70} y2={BY0 + 100 + k * 90} stroke={C.spr} strokeWidth={5} />
                <Head x={BX0 + 64} y={BY0 + 100 + k * 90} ang={180} color={C.spr} s={11} />
              </g>
            ))}
          </g>
          <Label x={(BX0 + BX1) / 2} y={BY1 + 60} size={30} color={C.gold} font="mono" opacity={ramp(t, cue(2) - 0.2, cue(2) + 0.5)}>
            E di dalam = 0
          </Label>
          {/* medan luar tegak lurus permukaan */}
          <g opacity={surf}>
            {[BY0 + 60, BY0 + 180, BY0 + 300].map((y) => (
              <g key={y}>
                <line x1={BX1} y1={y} x2={BX1 + 80} y2={y} stroke={C.gold} strokeWidth={5} />
                <Head x={BX1 + 86} y={y} ang={0} color={C.gold} s={11} />
                <line x1={BX0 - 80} y1={y} x2={BX0} y2={y} stroke={C.gold} strokeWidth={5} />
                <Head x={BX0 - 2} y={y} ang={0} color={C.gold} s={11} />
              </g>
            ))}
            <Label x={BX1 + 120} y={BY0 - 20} size={24} color={C.gold} anchor="start">
              ⟂ permukaan
            </Label>
          </g>
        </g>

        {/* B: sangkar Faraday */}
        <g opacity={sB}>
          {Array.from({length: 9}, (_, k) => {
            const y = 230 + k * 62;
            const inBox = y > 280 && y < 680;
            return (
              <g key={k}>
                <line x1={90} y1={y} x2={inBox ? 380 : 1130} y2={y} stroke={C.force} strokeOpacity={0.5} strokeWidth={2.4} />
                {inBox ? <line x1={840} y1={y} x2={1130} y2={y} stroke={C.force} strokeOpacity={0.5} strokeWidth={2.4} /> : null}
                <Head x={1130} y={y} ang={0} color={C.force} s={9} />
              </g>
            );
          })}
          <rect x={380} y={280} width={460} height={400} rx={20} fill="rgba(10,16,36,0.6)" stroke="#c8cfe6" strokeWidth={10} strokeDasharray="22 10" />
          <rect x={565} y={420} width={90} height={150} rx={14} fill="#1b2550" stroke={C.cyan} strokeWidth={3} />
          <Label x={610} y={455} size={20} color={C.muted} font="mono">
            sinyal
          </Label>
          {[0, 1, 2, 3].map((k) => (
            <rect key={k} x={585 + k * 14} y={530 - k * 12} width={9} height={12 + k * 12} fill={k === 0 ? C.heat : C.faint} />
          ))}
          <Label x={610} y={730} size={28} color={C.cyan}>
            rongga terlindung dari medan luar
          </Label>
        </g>

        {/* C: bola logam diberi muatan */}
        <g opacity={sC}>
          <circle cx={520} cy={480} r={200} fill="#3a4672" stroke="#c8cfe6" strokeWidth={4} />
          {Array.from({length: Math.round(28 * charge)}, (_, k) => {
            const a = (k / 28) * Math.PI * 2;
            return <Pt key={k} x={520 + 200 * Math.cos(a)} y={480 + 200 * Math.sin(a)} r={9} sign={1} t={t} glow={false} />;
          })}
          {Array.from({length: 16}, (_, k) => {
            const a = (k / 16) * Math.PI * 2;
            const L = 30 + 90 * charge;
            return (
              <g key={k} opacity={charge}>
                <line x1={520 + 215 * Math.cos(a)} y1={480 + 215 * Math.sin(a)} x2={520 + (215 + L) * Math.cos(a)} y2={480 + (215 + L) * Math.sin(a)} stroke={C.force} strokeWidth={4} />
                <Head x={520 + (221 + L) * Math.cos(a)} y={480 + (221 + L) * Math.sin(a)} ang={(a * 180) / Math.PI} color={C.force} s={10} />
              </g>
            );
          })}
          {Array.from({length: 6}, (_, k) => {
            const a = k * 1.1 + Math.floor(t * 6) * 0.7;
            const f = spark * (0.5 + 0.5 * Math.sin(t * 40 + k));
            return <path key={k} d={`M${520 + 205 * Math.cos(a)},${480 + 205 * Math.sin(a)} l${40 * Math.cos(a + 0.4)},${40 * Math.sin(a + 0.4)} l${-15 * Math.cos(a)},${20 * Math.sin(a)} l${40 * Math.cos(a - 0.3)},${40 * Math.sin(a - 0.3)}`} fill="none" stroke="#e8f0ff" strokeWidth={3} opacity={Math.min(1, f)} />;
          })}
          {/* meter medan permukaan */}
          <g transform="translate(1000 760)">
            <rect x={0} y={-420} width={40} height={420} rx={20} fill="#1b2550" stroke={C.faint} strokeWidth={2} />
            <rect x={0} y={-420 * charge} width={40} height={420 * charge} rx={20} fill={interpolateColors(Math.min(1, Math.max(0, (charge - 0.85) / 0.15)), [0, 1], [C.force, C.heat])} />
            <line x1={-10} y1={-400} x2={50} y2={-400} stroke={C.heat} strokeWidth={3} />
            <Label x={60} y={-400} size={22} color={C.heat} font="mono" anchor="start">
              3 × 10⁶ N/C
            </Label>
          </g>
        </g>
      </Stage>

      <Board
        t={t}
        op={slot(t, 0.3, cue(5) + 0.1)}
        title="Konduktor dalam kesetimbangan"
        accent={C.gold}
        items={[
          {at: wordOf(0, 'bergeser'), node: <>elektron bergeser melawan medan</>, color: C.pot},
          {at: wordOf(1, 'melawan'), node: <>medan induksi melawan medan luar</>, color: C.spr},
          {at: wordOf(2, 'nol'), node: <>E di dalam konduktor = 0</>, color: C.gold},
          {at: wordOf(3, 'permukaan'), node: <>muatan berlebih di permukaan</>, color: C.heat},
          {at: wordOf(3, 'tegak'), node: <>E luar ⟂ permukaan</>, color: C.gold},
          {at: wordOf(4, 'Faraday'), node: <>sangkar Faraday: rongga terlindung</>, color: C.cyan},
        ]}
      />
      <Stage>
        <Plan
          t={t}
          op={sC}
          title="PETA BERPIKIR"
          nodes={[
            {id: 'Q', label: 'Q maksimum', value: '3,3 μC', x: 1500, y: 230, ask: wordOf(5, 'Berapa'), solve: wordOf(6, 'tiga')},
            {id: 'E', label: 'batas: E permukaan', value: '3 × 10⁶ N/C', x: 1340, y: 370, ask: wordOf(6, 'membatasi'), given: true, w: 250},
            {id: 'R', label: 'R dalam m', value: '0,10 m', x: 1670, y: 370, ask: wordOf(6, 'jari'), given: true},
          ]}
          edges={[
            ['E', 'Q'],
            ['R', 'Q'],
          ]}
        />
      </Stage>
      <Steps
        x={1500}
        y={640}
        t={t}
        op={sC}
        accent={C.gold}
        size={31}
        rows={[
          {at: wordOf(6, 'membatasi'), node: <>E = <Frac n="kQ" d="R²" /> pada permukaan</>},
          {at: wordOf(6, 'Balik'), node: <>Q = <Frac n="E R²" d="k" /> = <Frac n={<>(3 × {ten(6)})(0,10)²</>} d={<>8,99 × {ten(9)}</>} /></>},
          {at: wordOf(6, 'tiga'), node: <>Q ≈ 3,3 × {ten('−6')} C</>, hl: true},
        ]}
      />
    </AbsoluteFill>
  );
};
