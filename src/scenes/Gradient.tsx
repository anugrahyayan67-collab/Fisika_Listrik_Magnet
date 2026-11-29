import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, ramp, smoothPath} from '../anim';
import {Board, Charge as Pt, FieldLines, Head, Ion, Steps, efield, fieldLines, slot, type P, type Q} from '../components/elec';
import {Frac, Label, Stage} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// 12.6 Medan & potensial: peta kontur (ekuipotensial dihitung dengan menelusuri arah ⟂ E) + garis medan dari dipol;
// medan menunjuk ke turunan tercuram, rapat kontur = kuat; medan seragam E = −ΔV/Δx (pelat 12 V / 3 mm → 4000 V/m);
// ekuipotensial ⟂ garis medan; pasangan Na⁺Cl⁻ gas: −6,10 eV, transfer elektron +1,53 eV → bersih −4,57 eV.

const DQ: Q[] = [
  {p: [420, 480], q: 1},
  {p: [800, 480], q: -1},
];

/** Telusuri kurva ekuipotensial: bergerak tegak lurus E sampai kembali dekat titik awal atau keluar kotak. */
const traceEq1 = (qs: Q[], start: P, dir = 1): {pts: P[]; closed: boolean} => {
  // berhenti tepat setelah satu putaran penuh mengelilingi muatan terdekat (tanpa melingkar berulang)
  const c = qs.reduce((m, q) => (Math.hypot(q.p[0] - start[0], q.p[1] - start[1]) < Math.hypot(m.p[0] - start[0], m.p[1] - start[1]) ? q : m)).p;
  let [x, y] = start;
  const pts: P[] = [[x, y]];
  const h = 3;
  let turned = 0;
  let prev = Math.atan2(y - c[1], x - c[0]);
  for (let i = 0; i < 4000; i++) {
    const [ex, ey] = efield(qs, x, y);
    const m = Math.hypot(ex, ey) || 1;
    x += (dir * h * -ey) / m;
    y += (dir * h * ex) / m;
    const a = Math.atan2(y - c[1], x - c[0]);
    let d = a - prev;
    if (d > Math.PI) d -= 2 * Math.PI;
    if (d < -Math.PI) d += 2 * Math.PI;
    turned += d;
    prev = a;
    if (Math.abs(turned) >= 2 * Math.PI) {
      pts.push(start);
      return {pts, closed: true};
    }
    if (i % 3 === 2) pts.push([x, y]);
    if (x < 40 || x > 1180 || y < 130 || y > 880) break;
  }
  return {pts, closed: false};
};
/** Kontur tertutup (satu putaran) atau terbuka (ditelusuri ke dua arah sampai tepi kotak). */
const traceEq = (qs: Q[], start: P): P[] => {
  const f = traceEq1(qs, start, 1);
  if (f.closed) return f.pts;
  const b = traceEq1(qs, start, -1);
  return [...b.pts.slice(1).reverse(), ...f.pts];
};
const EQS = [467, 500, 540, 600].flatMap((x) => [traceEq(DQ, [x, 480]), traceEq(DQ, [1220 - x, 480])]);
const EQD = EQS.map((p) => smoothPath(p));

export const Gradient: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const sA = slot(t, -0.2, cue(2) + 0.1);
  const sB = slot(t, cue(2) - 0.1, cue(5) + 0.1);
  const sC = ramp(t, cue(5) - 0.1, cue(5) + 0.6);

  const lines = fieldLines(DQ, 0, 14, {box: [40, 1180, 130, 880]});
  const fl = ramp(t, cue(1) - 0.2, cue(1) + 1.4);
  const eq = ramp(t, cue(0) + 0.4, cue(0) + 2.2);

  // B: pelat sejajar, ekuipotensial tegak (0, 3, 6, 9, 12 V)
  const xs = [200, 400, 600, 800, 1000];
  const perp = ramp(t, cue(3) - 0.2, cue(3) + 0.6);

  // C: tangga energi pembentukan pasangan ion
  const step1 = ramp(t, cue(6) - 0.2, cue(6) + 0.8);
  const step2 = ramp(t, wordOf(6, 'Tarikan') - 0.2, wordOf(6, 'Tarikan') + 1);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* A: peta kontur dipol */}
        <g opacity={sA}>
          {EQD.map((d, i) => (
            <path key={i} d={d} fill="none" stroke={i % 2 ? C.pot : C.heat} strokeOpacity={0.7} strokeWidth={2.6} pathLength={100} strokeDasharray="100 100" strokeDashoffset={100 * (1 - eq)} />
          ))}
          <FieldLines lines={lines} p={fl} t={t} op={0.75} />
          <Pt x={420} y={480} r={30} sign={1} t={t} />
          <Pt x={800} y={480} r={30} sign={-1} t={t} />
          <Label x={420} y={300} size={24} color={C.heat} font="mono" opacity={eq}>V tinggi</Label>
          <Label x={800} y={300} size={24} color={C.pot} font="mono" opacity={eq}>V rendah</Label>
          <Label x={610} y={860} size={26} color={C.muted} opacity={fl}>
            garis medan memotong kontur tegak lurus, dari V tinggi ke rendah
          </Label>
        </g>

        {/* B: medan seragam */}
        <g opacity={sB}>
          <rect x={150} y={250} width={22} height={460} rx={6} fill={C.heat} opacity={0.85} />
          <rect x={1028} y={250} width={22} height={460} rx={6} fill={C.pot} opacity={0.85} />
          {xs.map((x, k) => (
            <g key={x}>
              <line x1={x} y1={260} x2={x} y2={700} stroke={C.spr} strokeWidth={3} strokeDasharray="10 8" />
              <Label x={x} y={235} size={24} color={C.spr} font="mono">{`${12 - k * 3} V`}</Label>
            </g>
          ))}
          {[320, 420, 520, 620].map((y, k) => {
            const ph = (((t * 0.35 + k * 0.2) % 1) + 1) % 1;
            return (
              <g key={y}>
                <line x1={180} y1={y} x2={1020} y2={y} stroke={C.force} strokeOpacity={0.6} strokeWidth={2.6} />
                <Head x={1020} y={y} ang={0} color={C.force} s={10} />
                <circle cx={180 + 840 * ph} cy={y} r={4} fill="#fff" opacity={0.7 * Math.min(1, ph * 6) * (1 - ph)} />
              </g>
            );
          })}
          <g opacity={perp}>
            {xs.slice(1, 4).map((x) => (
              <path key={x} d={`M${x},420 h18 v-18`} fill="none" stroke={C.gold} strokeWidth={3} />
            ))}
          </g>
          <line x1={400} y1={760} x2={600} y2={760} stroke={C.ink} strokeWidth={2.5} />
          <Label x={500} y={790} size={26} color={C.ink} font="mono">Δx, ΔV = −3 V</Label>
        </g>

        {/* C: tangga energi Na + Cl → Na⁺Cl⁻ */}
        <g opacity={sC}>
          <line x1={150} y1={180} x2={150} y2={830} stroke={C.faint} strokeWidth={2} />
          <line x1={180} y1={420} x2={420} y2={420} stroke={C.muted} strokeWidth={5} />
          <Label x={300} y={395} size={24} color={C.muted} font="mono">Na + Cl (atom)</Label>
          <g opacity={step1}>
            <line x1={460} y1={420 - 1.53 * 60} x2={700} y2={420 - 1.53 * 60} stroke={C.kin} strokeWidth={5} />
            <Label x={580} y={420 - 1.53 * 60 - 25} size={24} color={C.kin} font="mono">Na⁺ + Cl⁻ jauh</Label>
            <line x1={440} y1={420} x2={440} y2={420 - 1.53 * 60 + 8} stroke={C.kin} strokeWidth={4} />
            <Head x={440} y={420 - 1.53 * 60 + 4} ang={-90} color={C.kin} s={10} />
            <Label x={452} y={385} size={22} color={C.kin} anchor="start" font="mono">+1,53 eV</Label>
          </g>
          <g opacity={step2}>
            <line x1={740} y1={420 - 1.53 * 60 + 6.1 * 60} x2={980} y2={420 - 1.53 * 60 + 6.1 * 60} stroke={C.work} strokeWidth={6} />
            <line x1={720} y1={420 - 1.53 * 60} x2={720} y2={420 - 1.53 * 60 + 6.1 * 60 - 8} stroke={C.pot} strokeWidth={4} />
            <Head x={720} y={420 - 1.53 * 60 + 6.1 * 60 - 4} ang={90} color={C.pot} s={10} />
            <Label x={710} y={560} size={22} color={C.pot} anchor="end" font="mono">−6,10 eV</Label>
            <Ion x={830} y={420 - 1.53 * 60 + 6.1 * 60 - 50} r={26} label="Na⁺" color={C.work} t={t} />
            <Ion x={900} y={420 - 1.53 * 60 + 6.1 * 60 - 50} r={34} label="Cl⁻" color={C.spr} t={t} />
            <line x1={1010} y1={420} x2={1010} y2={420 - 1.53 * 60 + 6.1 * 60} stroke={C.gold} strokeWidth={3} strokeDasharray="6 5" />
            <Label x={1020} y={560} size={24} color={C.gold} anchor="start" font="mono">bersih</Label>
            <Label x={1020} y={592} size={24} color={C.gold} anchor="start" font="mono">−4,57 eV</Label>
          </g>
        </g>
      </Stage>

      <Board
        t={t}
        op={sA}
        title="Medan dan potensial"
        accent={C.spr}
        items={[
          {at: wordOf(0, 'kontur'), node: <>ekuipotensial = garis kontur</>, color: C.spr},
          {at: wordOf(1, 'curam'), node: <>E menunjuk ke penurunan tercuram</>, color: C.force},
          {at: wordOf(1, 'rapat'), node: <>kontur rapat = medan kuat</>, color: C.gold},
        ]}
      />
      <Steps
        x={1490}
        y={470}
        t={t}
        op={sB}
        accent={C.spr}
        title="Medan seragam"
        size={32}
        rows={[
          {at: cue(2) + 0.3, node: <>E<sub>x</sub> = −<Frac n="ΔV" d="Δx" /></>, hl: true},
          {at: wordOf(3, 'tegak'), node: <>ekuipotensial ⟂ garis medan</>},
          {at: cue(4) + 0.2, node: <>E = <Frac n="12 V" d="3 × 10⁻³ m" /></>},
          {at: wordOf(4, 'empat'), node: <>E = 4000 V/m</>, hl: true},
        ]}
      />
      <Steps
        x={1490}
        y={480}
        t={t}
        op={sC}
        accent={C.work}
        title="Energi pasangan ion (gas)"
        size={31}
        rows={[
          {at: cue(5) + 0.3, node: <>U = −<Frac n="1,440 eV·nm" d="0,236 nm" /> ≈ −6,10 eV</>},
          {at: cue(6) + 0.2, node: <>transfer elektron: 5,14 − 3,61 = +1,53 eV</>},
          {at: wordOf(6, 'melepas'), node: <>ΔE = 1,53 − 6,10 = −4,57 eV</>, hl: true},
        ]}
      />
    </AbsoluteFill>
  );
};
