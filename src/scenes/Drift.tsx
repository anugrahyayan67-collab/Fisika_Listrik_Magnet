import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, ramp, rand} from '../anim';
import {Vec} from '../components/chem';
import {Board, Plan, Steps, slot} from '../components/elec';
import {Wire3D} from '../components/flowwire';
import {Frac, Label, Stage, Sup} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// 13.1 Kelajuan hanyut. Potongan kawat besar: kotak volume sepanjang v_d·Δt melewati penampang A → I = n e v_d A.
// Contoh: Cu 1 mm², 1 A, n = 8,47×10²⁸ m⁻³ → v_d = 7,4×10⁻⁵ m/s (1 m ≈ 3,8 jam, kalah dari siput). Lampu menyala
// seketika: kawat sudah penuh elektron, sinyal medan merambat cepat (analogi pipa penuh air). Gerak acak ≈ 10⁶ m/s
// dengan hanyutan kecil di atasnya (lintasan zigzag satu elektron).

const ten = (e: number | string) => (
  <>
    10<Sup>{e}</Sup>
  </>
);
const X0 = 120;
const X1 = 1140;
const WY = 330;
const WH = 170;

/** Lintasan zigzag satu elektron (tumbukan tiap 0,22 s, laju tetap, pantul di dinding) + hanyut ke kiri. */
const zig = (t: number, drift: number): [number, number][] => {
  const pts: [number, number][] = [];
  let x = 820;
  let y = WY;
  const step = 0.22;
  const n = Math.max(0, Math.floor(t / step));
  pts.push([x, y]);
  for (let i = 0; i <= n; i++) {
    const a = rand(i * 17 + 3) * Math.PI * 2;
    const dt = i < n ? step : t - n * step;
    x += Math.cos(a) * 520 * dt - drift * dt;
    y += Math.sin(a) * 520 * dt;
    if (y < WY - WH / 2 + 18) y = 2 * (WY - WH / 2 + 18) - y;
    if (y > WY + WH / 2 - 18) y = 2 * (WY + WH / 2 - 18) - y;
    x = Math.max(X0 + 40, Math.min(X1 - 40, x));
    pts.push([x, y]);
  }
  return pts.slice(-14);
};

export const Drift: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  const wIn = ramp(t, -0.2, 0.9);
  const dist = -26 * t; // hanyutan pelan (diperbesar agar terlihat)
  const box = ramp(t, wordOf(0, 'Arus') - 0.2, wordOf(0, 'Arus') + 0.8) * (1 - ramp(t, cue(2) - 0.3, cue(2) + 0.4));
  const boxLen = 120 + 0 * Math.sin(t);
  const sweep = ((t * 0.35) % 1 + 1) % 1; // kotak volume bergeser melewati penampang

  // balapan 1 m: elektron vs siput
  const race = ramp(t, cue(2) - 0.1, cue(2) + 0.6) * (1 - ramp(t, cue(3) - 0.3, cue(3) + 0.4));
  const ru = ramp(t, cue(2) + 0.4, cue(3) - 0.4, EASE_IN_OUT);
  const snailU = Math.min(1, ru * 6); // siput sampai jauh lebih dulu
  const eU = ru * 0.999;

  // pipa penuh air
  const pipe = ramp(t, cue(3) - 0.1, cue(3) + 0.6) * (1 - ramp(t, cue(4) - 0.3, cue(4) + 0.4));
  const tap = ramp(t, wordOf(3, 'penuh') - 0.2, wordOf(3, 'penuh') + 0.3);
  const pulse = ramp(t, wordOf(3, 'penuh') - 0.1, wordOf(3, 'penuh') + 0.6);
  const fieldSweep = ramp(t, wordOf(3, 'medan') - 0.2, wordOf(3, 'medan') + 0.7);

  // gerak acak
  const zigOn = ramp(t, wordOf(4, 'acak') - 0.3, wordOf(4, 'acak') + 0.6);
  const zt = Math.max(0, t - (wordOf(4, 'acak') - 0.3));
  const path = zig(zt, 34);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* potongan kawat besar */}
        <g opacity={wIn}>
          <Wire3D x0={X0} x1={X1} y={WY} h={WH} dist={dist} t={t} n={46} op={1 - 0.5 * zigOn} />
          {/* penampang A */}
          <ellipse cx={640} cy={WY} rx={34} ry={WH / 2 - 4} fill={C.cyan} opacity={0.14 * box} stroke={C.cyan} strokeWidth={3} strokeOpacity={box} />
          <Label x={640} y={WY - WH / 2 - 26} size={28} color={C.cyan} font="serif" italic opacity={box}>A</Label>
          {/* kotak volume v_d·Δt yang menyapu penampang */}
          <g opacity={box}>
            <rect x={640 - boxLen * sweep} y={WY - WH / 2 + 6} width={boxLen} height={WH - 12} rx={12} fill={C.gold} opacity={0.12} stroke={C.gold} strokeWidth={2.5} strokeDasharray="8 6" />
            <line x1={640 - boxLen * sweep} y1={WY + WH / 2 + 24} x2={640 - boxLen * sweep + boxLen} y2={WY + WH / 2 + 24} stroke={C.gold} strokeWidth={2.5} />
            <text x={640 - boxLen * sweep + boxLen / 2} y={WY + WH / 2 + 56} textAnchor="middle" fontFamily={FONT.serif} fontStyle="italic" fontSize={26} fill={C.gold}>
              v<tspan baselineShift="sub" fontSize={17}>d</tspan> Δt
            </text>
          </g>
          {/* sinyal medan merambat cepat (baris 3) */}
          <g opacity={fieldSweep * (1 - zigOn)}>
            {Array.from({length: 9}, (_, k) => {
              const x = 1080 - k * 110;
              const on = Math.max(0, Math.min(1, fieldSweep * 9 - k));
              return <Vec key={k} x1={x} y1={WY + WH / 2 + 30} x2={x - 70} y2={WY + WH / 2 + 30} color={C.force} w={4} head={11} op={on} />;
            })}
            <Label x={630} y={WY + WH / 2 + 72} size={24} color={C.force} opacity={fieldSweep}>medan E terpasang di seluruh kawat hampir seketika</Label>
          </g>
          {/* lintasan zigzag satu elektron (baris 4) */}
          <g opacity={zigOn}>
            <path d={path.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ')} fill="none" stroke="#9fd4ff" strokeWidth={3} opacity={0.9} />
            <circle cx={path[path.length - 1][0]} cy={path[path.length - 1][1]} r={11} fill={C.pot} stroke="#fff" strokeWidth={2} />
            <Vec x1={760} y1={WY + WH / 2 + 34} x2={600} y2={WY + WH / 2 + 34} color={C.gold} w={6} head={15} />
            <Label x={680} y={WY + WH / 2 + 72} size={24} color={C.gold}>rata-rata: hanyut pelan</Label>
            <Label x={1000} y={WY - WH / 2 - 26} size={24} color="#9fd4ff">acak ≈ 10⁶ m/s</Label>
          </g>
        </g>

        {/* kawat nyata di bawah + jendela perbesaran (baris 0–1) */}
        <g opacity={wIn * (1 - ramp(t, cue(2) - 0.3, cue(2) + 0.4))}>
          <path d="M150,770 C400,740 700,800 1100,760" fill="none" stroke="#d8a070" strokeWidth={9} strokeLinecap="round" />
          <rect x={590} y={745} width={100} height={50} rx={8} fill="none" stroke={C.cyan} strokeWidth={3} />
          <line x1={590} y1={745} x2={X0 + 40} y2={WY + WH / 2} stroke={C.cyan} strokeWidth={2} strokeDasharray="6 6" opacity={0.7} />
          <line x1={690} y1={745} x2={X1 - 40} y2={WY + WH / 2} stroke={C.cyan} strokeWidth={2} strokeDasharray="6 6" opacity={0.7} />
          <Label x={640} y={830} size={24} color={C.muted}>kawat tembaga 1 mm² (diperbesar jutaan kali di atas)</Label>
        </g>

        {/* balapan 1 meter */}
        <g opacity={race}>
          <rect x={200} y={640} width={840} height={16} rx={4} fill="#e6c27a" opacity={0.85} />
          {Array.from({length: 11}, (_, k) => (
            <line key={k} x1={200 + k * 84} y1={640} x2={200 + k * 84} y2={k % 5 ? 626 : 616} stroke="#3a2a10" strokeWidth={2} />
          ))}
          <Label x={200} y={686} size={20} color={C.muted} font="mono">0</Label>
          <Label x={1040} y={686} size={20} color={C.muted} font="mono">1 m</Label>
          {/* siput */}
          <g transform={`translate(${200 + 840 * snailU} 600)`}>
            <ellipse cx={0} cy={18} rx={42} ry={10} fill="#c9a77a" />
            <circle cx={-6} cy={-6} r={24} fill="#b07b4a" stroke="#e8c49a" strokeWidth={3} />
            <path d="M-6,-6 m-12,0 a12,12 0 1 1 12,12" fill="none" stroke="#e8c49a" strokeWidth={3} />
            <line x1={34} y1={10} x2={44} y2={-10} stroke="#c9a77a" strokeWidth={3} />
            <circle cx={44} cy={-12} r={4} fill="#c9a77a" />
          </g>
          <Label x={200 + 840 * snailU} y={555} size={22} color="#e8c49a">siput</Label>
          {/* elektron */}
          <circle cx={200 + 840 * eU} cy={740} r={14} fill={C.pot} stroke="#fff" strokeWidth={2} />
          <Label x={200 + 840 * eU} y={776} size={22} color={C.pot}>elektron</Label>
          <Label x={620} y={560} size={30} color={C.gold} font="mono">{`${(3.77 * ru).toFixed(1).replace('.', ',')} jam`}</Label>
        </g>

        {/* pipa penuh air */}
        <g opacity={pipe}>
          <rect x={200} y={640} width={760} height={56} rx={14} fill="#3aa8ff" opacity={0.4} stroke="#c8d3f0" strokeWidth={4} />
          <rect x={150} y={622} width={50} height={92} rx={10} fill="#8a96c8" />
          <rect x={163} y={600 - 18 * tap} width={24} height={30} rx={6} fill={C.heat} />
          <circle cx={200 + 760 * pulse} cy={668} r={30} fill="#fff" opacity={0.35 * Math.sin(Math.PI * pulse)} />
          {/* air keluar di ujung kanan seketika */}
          {Array.from({length: 7}, (_, k) => {
            const ph = (((t * 1.4 + k / 7) % 1) + 1) % 1;
            return <circle key={k} cx={968 + 60 * ph} cy={668 + 120 * ph * ph} r={8} fill="#7cc4ff" opacity={tap * (1 - ph)} />;
          })}
          <Label x={580} y={740} size={24} color={C.muted}>pipa sudah penuh: air langsung keluar di ujung</Label>
        </g>
      </Stage>

      <Steps
        x={1490}
        y={260}
        t={t}
        op={slot(t, 0.3, cue(1) + 0.1)}
        accent={C.cyan}
        title="Kelajuan hanyut"
        size={30}
        rows={[
          {at: wordOf(0, 'Arus'), label: 'arus', node: <>I = n e v<sub>d</sub> A</>, hl: true},
          {at: wordOf(0, 'hanyut'), label: 'n', node: <>rapat elektron bebas (per m³)</>},
        ]}
      />
      <Stage>
        <Plan
          t={t}
          op={ramp(t, cue(1) - 0.1, cue(1) + 0.6)}
          title="PETA BERPIKIR"
          nodes={[
            {id: 'v', label: 'kelajuan hanyut', value: '7,4×10⁻⁵ m/s', x: 1490, y: 190, ask: wordOf(1, 'Balik'), solve: wordOf(1, 'Hasilnya'), w: 240},
            {id: 'I', label: 'I', value: '1 A', x: 1290, y: 330, ask: wordOf(1, 'Balik') + 0.4, given: true, w: 165},
            {id: 'n', label: 'n (/m³)', value: '8,47×10²⁸', x: 1390, y: 460, ask: wordOf(1, 'Balik') + 0.6, solve: wordOf(1, 'Rapat'), w: 165},
            {id: 'e', label: 'e', value: '1,602×10⁻¹⁹', x: 1590, y: 460, ask: wordOf(1, 'Balik') + 0.8, given: true, w: 165},
            {id: 'A', label: 'A (m²)', value: '10⁻⁶', x: 1690, y: 330, ask: wordOf(1, 'Balik') + 1.0, solve: wordOf(1, 'enam'), w: 165},
          ]}
          edges={[
            ['I', 'v'],
            ['n', 'v'],
            ['e', 'v'],
            ['A', 'v'],
          ]}
        />
      </Stage>
      <Steps
        x={1490}
        y={722}
        t={t}
        op={slot(t, cue(1) - 0.1, cue(2) + 0.1)}
        accent={C.gold}
        size={28}
        rows={[
          {at: wordOf(1, 'Balik'), label: 'balik rumus', node: <>v<sub>d</sub> = <Frac n="I" d="n e A" /></>},
          {at: wordOf(1, 'enam'), label: 'satuan', node: <>1 mm² = {ten('−6')} m²</>},
          {at: wordOf(1, 'Hasilnya'), label: 'hitung', node: <>v<sub>d</sub> = <Frac n="1" d={<>(8,47 × {ten(28)})(1,602 × {ten('−19')})({ten('−6')})</>} /></>},
          {at: wordOf(1, 'Hasilnya') + 0.8, label: 'hasil', node: <>v<sub>d</sub> ≈ 7,4 × {ten('−5')} m/s</>, hl: true},
        ]}
      />
      <Board
        t={t}
        op={ramp(t, cue(2) - 0.1, cue(2) + 0.5)}
        y={710}
        title="Lambat, tetapi seketika"
        accent={C.gold}
        items={[
          {at: wordOf(2, 'empat'), node: <>1 m butuh ≈ 3,8 jam</>, color: C.gold},
          {at: wordOf(2, 'siput'), node: <>lebih lambat daripada siput</>, color: '#e8c49a'},
          {at: wordOf(3, 'penuh'), node: <>kawat sudah penuh elektron</>, color: C.pot},
          {at: wordOf(3, 'medan'), node: <>medan merambat: semua hanyut serentak</>, color: C.force},
          {at: wordOf(4, 'sejuta'), node: <>gerak acak ≈ 10⁶ m/s, hanyutan kecil</>, color: C.cyan},
        ]}
      />
    </AbsoluteFill>
  );
};
