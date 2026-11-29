import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {Board, Charge as Pt, Head, Plan, Steps, slot} from '../components/elec';
import {Frac, Label, Stage, Sup} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// 12.4 Gerak muatan dalam medan: pelat sejajar (+ bawah, − atas, E ke atas) → elektron dipercepat ke bawah (ke pelat +);
// analogi jatuh bebas; Contoh 12.18 (vx = 2,0 × 10⁷ m/s, L = 4,0 cm, E = 1,0 × 10⁴ N/C → t = 2,0 ns, y ≈ 3,5 mm, 10°)
// dengan peta berpikir; Millikan (tetes 1 µm, 3e → E ≈ 7,7 × 10⁴ N/C) + histogram kelipatan e. Skala gambar: 20 px/mm.

const ten = (e: number | string) => (
  <>
    10<Sup>{e}</Sup>
  </>
);
const X0 = 160;
const X1 = 960; // 40 mm × 20 px/mm
const YT = 300;
const YB = 640;
const YM = (YT + YB) / 2;

const PlatesUD: React.FC<{t: number; op?: number; x0?: number; x1?: number; yt?: number; yb?: number; flip?: boolean}> = ({t, op = 1, x0 = X0, x1 = X1, yt = YT, yb = YB, flip = false}) => (
  <g opacity={op}>
    <rect x={x0} y={yt - 16} width={x1 - x0} height={16} rx={4} fill={flip ? C.heat : C.pot} opacity={0.9} />
    <rect x={x0} y={yb} width={x1 - x0} height={16} rx={4} fill={flip ? C.pot : C.heat} opacity={0.9} />
    {Array.from({length: 8}, (_, k) => {
      const x = x0 + ((x1 - x0) * (k + 0.5)) / 8;
      const ph = (((t * 0.35 + k * 0.17) % 1) + 1) % 1;
      return (
        <g key={k}>
          <text x={x} y={yt - 30} textAnchor="middle" fontFamily={FONT.head} fontWeight={700} fontSize={28} fill={flip ? C.heat : C.pot}>
            {flip ? '+' : '−'}
          </text>
          <text x={x} y={yb + 50} textAnchor="middle" fontFamily={FONT.head} fontWeight={700} fontSize={26} fill={flip ? C.pot : C.heat}>
            {flip ? '−' : '+'}
          </text>
          <line x1={x} y1={yb - 6} x2={x} y2={yt + 6} stroke={C.force} strokeOpacity={0.3} strokeWidth={2.2} />
          <Head x={x} y={(yt + yb) / 2 - 40} ang={flip ? 90 : -90} color={C.force} s={8} op={0.6} />
          <circle cx={x} cy={flip ? yt + 8 + (yb - yt - 16) * ph : yb - 8 - (yb - yt - 16) * ph} r={3} fill="#fff" opacity={0.6 * Math.min(1, ph * 6) * (1 - ph)} />
        </g>
      );
    })}
  </g>
);

export const Motion: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const sA = slot(t, -0.2, cue(6) + 0.1);
  const sB = ramp(t, cue(6) - 0.1, cue(6) + 0.6);

  // elektron diluncurkan berulang (gerak lambat: lintas pelat 3 s, siklus 4 s), lintasan parabola sungguhan
  const launch = ramp(t, cue(2) + 0.2, cue(2) + 0.6);
  const cyc = ((t - cue(2)) % 4 + 4) % 4;
  const u = Math.min(1, cyc / 3); // 0..1 sepanjang pelat
  const Ypx = 70; // 3,5 mm × 20 px/mm
  const ex = mix(X0 - 120, X1, u) + (cyc > 3 ? (cyc - 3) * 200 : 0);
  const ey = YM + Ypx * u * u + (cyc > 3 ? (cyc - 3) * 200 * Math.tan((10 * Math.PI) / 180) * 1.0 : 0);
  const fadeE = Math.min(1, cyc / 0.3) * (cyc > 3.6 ? Math.max(0, 1 - (cyc - 3.6) / 0.4) : 1);
  const trail: [number, number][] = Array.from({length: 40}, (_, i) => {
    const uu = (u * i) / 39;
    return [mix(X0 - 120, X1, uu), YM + Ypx * uu * uu];
  });
  const marks = ramp(t, cue(5) - 0.2, cue(5) + 0.8);
  const ball = slot(t, cue(1) - 0.2, cue(2) + 0.2);

  // Millikan
  const drop = 9 * Math.sin(t * 1.4);
  const hist = ramp(t, cue(7) - 0.2, cue(7) + 1.2);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <g opacity={sA}>
          <PlatesUD t={t} />
          <Label x={X1 + 60} y={YM - 60} size={32} color={C.force} font="serif" italic>
            E ↑
          </Label>
          {/* baris 0: elektron diam dipercepat ke pelat + */}
          <g opacity={slot(t, cue(0) + 0.3, cue(2) + 0.1)}>
            {(() => {
              const tt = ((t - cue(0) - 0.3) % 3 + 3) % 3;
              const yy = YM - 100 + 0.5 * 50 * tt * tt;
              const f = Math.min(1, tt * 3) * (yy > YB - 30 ? 0 : 1);
              return (
                <g opacity={f}>
                  <Pt x={560} y={Math.min(yy, YB - 30)} r={16} sign={-1} t={t} />
                  <line x1={560} y1={Math.min(yy, YB - 30) + 22} x2={560} y2={Math.min(yy, YB - 30) + 80} stroke={C.pot} strokeWidth={5} />
                  <Head x={560} y={Math.min(yy, YB - 30) + 86} ang={90} color={C.pot} s={11} />
                  <Label x={600} y={Math.min(yy, YB - 30) + 50} size={26} color={C.pot} font="serif" italic anchor="start">
                    a = eE/m
                  </Label>
                </g>
              );
            })()}
          </g>
          {/* baris 1: bola dilempar mendatar sebagai pembanding */}
          <g opacity={ball}>
            {Array.from({length: 7}, (_, i) => {
              const uu = i / 6;
              return <circle key={i} cx={mix(250, 700, uu)} cy={YT + 60 + 140 * uu * uu} r={12} fill={C.kin} opacity={0.25 + 0.6 * (i / 6)} />;
            })}
            <Label x={480} y={YT + 40} size={26} color={C.kin}>
              bola dilempar mendatar: parabola
            </Label>
          </g>
          {/* elektron masuk mendatar */}
          <g opacity={launch}>
            <path d={trail.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')} fill="none" stroke={C.pot} strokeWidth={3} strokeDasharray="6 6" opacity={0.7} />
            <g opacity={fadeE}>
              <Pt x={ex} y={ey} r={15} sign={-1} t={t} />
            </g>
            <line x1={X0 - 160} y1={YM} x2={X0 - 40} y2={YM} stroke={C.cyan} strokeWidth={5} />
            <Head x={X0 - 34} y={YM} ang={0} color={C.cyan} s={11} />
            <Label x={X0 - 60} y={YM - 30} size={21} color={C.cyan} font="mono">
              2,0 × 10⁷ m/s
            </Label>
            <line x1={X0} y1={YB + 70} x2={X1} y2={YB + 70} stroke={C.ink} strokeWidth={2} />
            <Label x={(X0 + X1) / 2} y={YB + 100} size={26} color={C.ink} font="mono">
              L = 4,0 cm
            </Label>
          </g>
          {/* hasil: simpangan & sudut */}
          <g opacity={marks}>
            <line x1={X1 + 20} y1={YM} x2={X1 + 20} y2={YM + Ypx} stroke={C.gold} strokeWidth={3} />
            <line x1={X1 + 8} y1={YM} x2={X1 + 32} y2={YM} stroke={C.gold} strokeWidth={3} />
            <line x1={X1 + 8} y1={YM + Ypx} x2={X1 + 32} y2={YM + Ypx} stroke={C.gold} strokeWidth={3} />
            <Label x={X1 + 50} y={YM + Ypx / 2} size={26} color={C.gold} font="mono" anchor="start">
              y ≈ 3,5 mm
            </Label>
            <line x1={X1} y1={YM + Ypx} x2={X1 + 200} y2={YM + Ypx + 200 * Math.tan((10 * Math.PI) / 180)} stroke={C.gold} strokeWidth={2} strokeDasharray="5 5" />
            <line x1={X1} y1={YM + Ypx} x2={X1 + 200} y2={YM + Ypx} stroke={C.muted} strokeWidth={2} strokeDasharray="5 5" />
            <Label x={X1 + 150} y={YM + Ypx + 60} size={24} color={C.gold}>
              ≈ 10°
            </Label>
          </g>
        </g>

        {/* Millikan */}
        <g opacity={sB}>
          <PlatesUD t={t} x0={200} x1={900} yt={250} yb={600} flip />
          <Label x={550} y={680} size={26} color={C.muted}>
            tetes bermuatan −3e, medan ke bawah
          </Label>
          <circle cx={550} cy={425 + drop} r={34} fill="#e8c46a" opacity={0.9} />
          <circle cx={540} cy={415 + drop} r={10} fill="#fff" opacity={0.4} />
          <line x1={550} y1={465 + drop} x2={550} y2={560 + drop} stroke={C.kin} strokeWidth={6} />
          <Head x={550} y={566 + drop} ang={90} color={C.kin} s={12} />
          <Label x={580} y={530 + drop} size={26} color={C.kin} font="serif" italic anchor="start">
            mg
          </Label>
          <line x1={550} y1={385 + drop} x2={550} y2={290 + drop} stroke={C.force} strokeWidth={6} />
          <Head x={550} y={284 + drop} ang={-90} color={C.force} s={12} />
          <Label x={580} y={320 + drop} size={26} color={C.force} font="serif" italic anchor="start">
            qE
          </Label>
          {/* histogram muatan */}
          <g opacity={hist} transform="translate(220 840)">
            <line x1={0} y1={0} x2={700} y2={0} stroke={C.faint} strokeWidth={2} />
            {[1, 2, 3, 4, 5].map((n) => (
              <g key={n}>
                <rect x={n * 130 - 30} y={-(110 - n * 14) * hist} width={60} height={(110 - n * 14) * hist} rx={6} fill={C.pot} opacity={0.85} />
                <Label x={n * 130} y={26} size={24} color={C.pot} font="mono">
                  {`${n}e`}
                </Label>
              </g>
            ))}
          </g>
        </g>
      </Stage>

      <Board
        t={t}
        op={slot(t, 0.3, cue(4) + 0.1)}
        title="Catatan: gerak dalam medan seragam"
        accent={C.pot}
        items={[
          {at: wordOf(0, 'seragam'), node: <>pelat sejajar: E seragam</>, color: C.force},
          {at: wordOf(0, 'percepatannya'), node: <>a = qE/m, tetap</>, color: C.pot},
          {at: wordOf(1, 'jatuh'), node: <>seperti jatuh bebas: g → qE/m</>, color: C.kin},
          {at: cue(3) + 0.2, node: <>mendatar tetap, tegak dipercepat → parabola</>, color: C.cyan},
        ]}
      />
      <Stage>
        <Plan
          t={t}
          op={slot(t, cue(4) - 0.1, cue(6) + 0.1)}
          title="PETA BERPIKIR"
          nodes={[
            {id: 'y', label: 'simpangan y', value: '3,5 mm', x: 1500, y: 210, ask: wordOf(4, 'Ditanya'), solve: wordOf(5, 'milimeter') - 0.3},
            {id: 'a', label: 'percepatan a', value: '1,8 × 10¹⁵', x: 1340, y: 340, ask: wordOf(4, 'butuh'), solve: wordOf(5, 'percepatannya')},
            {id: 'tt', label: 'waktu t', value: '2,0 ns', x: 1660, y: 340, ask: wordOf(4, 'butuh') + 0.3, solve: wordOf(5, 'waktunya')},
            {id: 'aa', label: 'e, E, m', value: 'a = eE/m', x: 1340, y: 470, ask: wordOf(4, 'Percepatan', 1), given: true},
            {id: 'tb', label: 'L, vₓ', value: 't = L/vₓ', x: 1660, y: 470, ask: wordOf(4, 'Waktu', 1), given: true},
          ]}
          edges={[
            ['a', 'y'],
            ['tt', 'y'],
            ['aa', 'a'],
            ['tb', 'tt'],
          ]}
        />
      </Stage>
      <Steps
        x={1500}
        y={720}
        t={t}
        op={slot(t, cue(4) - 0.1, cue(6) + 0.1)}
        accent={C.pot}
        size={29}
        rows={[
          {at: wordOf(5, 'waktunya'), node: <>t = <Frac n="0,040 m" d={<>2,0 × {ten(7)} m/s</>} /> = 2,0 ns</>},
          {at: wordOf(5, 'percepatannya'), node: <>a = <Frac n="eE" d="m" /> ≈ 1,76 × {ten(15)} m/s²</>},
          {at: wordOf(5, 'Setengah'), label: 'simpangan', node: <>y = ½ a t² ≈ 3,5 mm</>, hl: true},
          {at: wordOf(5, 'Setengah') + 0.9, label: 'sudut', node: <>θ ≈ 10°</>, hl: true},
        ]}
      />
      <Steps
        x={1500}
        y={470}
        t={t}
        op={sB}
        accent={C.gold}
        title="Millikan: tetes melayang"
        size={30}
        rows={[
          {at: wordOf(6, 'melayang'), label: 'melayang', node: <>qE = mg</>},
          {at: wordOf(6, 'melayang') + 0.7, label: 'muatan', node: <>q = 3e</>},
          {at: wordOf(6, 'tujuh'), node: <>E = <Frac n="mg" d="3e" /> ≈ 7,7 × {ten(4)} N/C</>, hl: true},
          {at: cue(7) + 0.3, node: <>q selalu = n e</>, hl: true},
        ]}
      />
    </AbsoluteFill>
  );
};
