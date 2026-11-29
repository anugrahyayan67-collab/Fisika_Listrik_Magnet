import React from 'react';
import {AbsoluteFill, interpolateColors} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {Vec} from '../components/chem';
import {BatterySym, Board, Flow, Resistor, Steps, Wire, slot, type P} from '../components/elec';
import {Label, Stage} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// 13.6 Hukum Kirchhoff. Rangkaian dua simpal: kiri ε₁ = 12 V + R₁ = 2 Ω, tengah R₃ = 4 Ω, kanan ε₂ = 6 V + R₂ = 3 Ω
// (kutub + di atas). Tebakan: I₁ → kanan, I₂ → kiri, I₃ ke bawah (I₁ + I₂ = I₃). Penyelesaian: I₃ = 1,85 A,
// I₁ = 2,31 A, I₂ = −0,46 A → arah I₂ dibalik, baterai 6 V diisi. Neraca daya: 27,7 W = 2,8 W + 24,9 W (≈ 25 W).
// Pejalan simpal kiri + grafik potensial: +12 di baterai, −4,62 di R₁, −7,38 di R₃ → kembali 0.

const XL = 200;
const XM = 620;
const XR = 1040;
const YT = 250;
const YB = 620;
const I1 = 2.31;
const I2 = -0.46;
const I3 = 1.85;

export const Kirchhoff: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  const sIn = ramp(t, -0.2, 0.9);
  const qmark = ramp(t, cue(0) + 0.8, cue(0) + 1.5) * (1 - ramp(t, wordOf(6, 'tengah') - 0.3, wordOf(6, 'tengah') + 0.4));
  const node = ramp(t, wordOf(1, 'pertama') - 0.2, wordOf(1, 'pertama') + 0.6) * (1 - ramp(t, cue(2) + 0.2, cue(2) + 0.8));
  const walk = ramp(t, wordOf(2, 'kedua') - 0.2, wordOf(2, 'kedua') + 0.6) * (1 - ramp(t, cue(8) - 0.4, cue(8) + 0.3));
  const vals = ramp(t, cue(3) - 0.1, cue(3) + 0.8);
  const guess = ramp(t, wordOf(4, 'Tebak') - 0.2, wordOf(4, 'Tebak') + 0.6);
  const loops = ramp(t, wordOf(4, 'simpal') - 0.2, wordOf(4, 'simpal') + 0.6) * (1 - ramp(t, cue(6) - 0.3, cue(6) + 0.3));
  const solved = ramp(t, wordOf(6, 'tengah') - 0.2, wordOf(6, 'tengah') + 0.6);
  const flip = ramp(t, wordOf(7, 'berlawanan') - 0.3, wordOf(7, 'berlawanan') + 0.9, EASE_IN_OUT);
  const charge = ramp(t, wordOf(7, 'diisi') - 0.2, wordOf(7, 'diisi') + 0.6);
  const power = ramp(t, cue(8) - 0.1, cue(8) + 0.8);

  // pejalan simpal kiri: (XM,YT) → R₁ → (XL,YT) → ε₁ ke bawah? arah searah jarum jam: XL,YB → XL,YT (naik lewat ε₁) → XM,YT (R₁) → XM,YB (R₃) → XL,YB
  const loopPts: P[] = [
    [XL, YB],
    [XL, YT],
    [XM, YT],
    [XM, YB],
    [XL, YB],
  ];
  const segL = [YB - YT, XM - XL, YB - YT, XM - XL];
  const tot = segL.reduce((a, b) => a + b, 0);
  const wu = (((t - cue(2)) * 0.12) % 1 + 1) % 1;
  let d = wu * tot;
  let si = 0;
  while (si < 3 && d > segL[si]) {
    d -= segL[si];
    si++;
  }
  const f = d / segL[si];
  const wx = loopPts[si][0] + (loopPts[si + 1][0] - loopPts[si][0]) * f;
  const wy = loopPts[si][1] + (loopPts[si + 1][1] - loopPts[si][1]) * f;
  // potensial sepanjang simpal: naik 12 di baterai (tengah sisi kiri), turun 4,62 di R₁ (tengah atas), turun 7,38 di R₃ (tengah sisi tengah)
  const Vat = (u: number) => {
    const x = u * tot;
    const b = (YB - YT) / 2;
    let V = 0;
    if (x > b - 20) V += 12 * Math.min(1, (x - (b - 20)) / 40);
    const r1 = YB - YT + (XM - XL) / 2;
    if (x > r1 - 60) V -= 4.62 * Math.min(1, (x - (r1 - 60)) / 120);
    const r3 = YB - YT + (XM - XL) + (YB - YT) / 2;
    if (x > r3 - 60) V -= 7.38 * Math.min(1, (x - (r3 - 60)) / 120);
    return V;
  };
  const GX0 = 160;
  const GX1 = 640;
  const GY0 = 860;
  const vGraph = Array.from({length: 160}, (_, k) => {
    const u = k / 159;
    return `${k ? 'L' : 'M'}${(GX0 + (GX1 - GX0) * u).toFixed(1)},${(GY0 - 12 * Vat(u)).toFixed(1)}`;
  }).join(' ');

  const i2col = interpolateColors(flip, [0, 1], [C.cyan, C.heat]);
  const v = 22;
  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <g opacity={sIn}>
          <Wire pts={[[XL, YB], [XL, YT], [XR, YT], [XR, YB], [XL, YB]]} />
          <Wire pts={[[XM, YT], [XM, YB]]} />
          <BatterySym x={XL} y={470} rot={90} />
          <BatterySym x={XR} y={470} rot={90} />
          <Resistor x={410} y={YT} len={110} label="R₁" />
          <Resistor x={XM} y={440} rot={90} len={110} />
          <Resistor x={830} y={YT} len={110} label="R₂" />
          <Label x={XM + 30} y={440} size={24} color={C.ink} font="mono" anchor="start">R₃</Label>
          <g opacity={vals}>
            <Label x={XL - 40} y={470} size={24} color={C.kin} font="mono" anchor="end">12 V</Label>
            <Label x={XR + 40} y={470} size={24} color={C.kin} font="mono" anchor="start">6 V</Label>
            <Label x={410} y={YT + 42} size={22} color={C.gold} font="mono">2 Ω</Label>
            <Label x={XM + 30} y={474} size={22} color={C.gold} font="mono" anchor="start">4 Ω</Label>
            <Label x={830} y={YT + 42} size={22} color={C.gold} font="mono">3 Ω</Label>
          </g>
          {/* tanda tanya tiap cabang */}
          {[
            [300, YT - 50],
            [XM - 40, 340],
            [940, YT - 50],
          ].map(([x, y], k) => (
            <text key={k} x={x} y={y} textAnchor="middle" fontFamily={FONT.head} fontWeight={700} fontSize={40} fill={C.kin} opacity={qmark * (0.7 + 0.3 * Math.sin(t * 3 + k))}>?</text>
          ))}
          {/* titik cabang */}
          <g opacity={node}>
            <circle cx={XM} cy={YT} r={18 + 4 * Math.sin(t * 4)} fill="none" stroke={C.gold} strokeWidth={4} />
            <Vec x1={XM - 150} y1={YT - 40} x2={XM - 30} y2={YT - 40} color={C.cyan} w={5} head={13} />
            <Vec x1={XM + 150} y1={YT - 40} x2={XM + 30} y2={YT - 40} color={C.cyan} w={5} head={13} />
            <Vec x1={XM + 40} y1={YT + 20} x2={XM + 40} y2={YT + 120} color={C.cyan} w={5} head={13} />
            <Label x={XM} y={YT - 80} size={24} color={C.gold} font="mono">masuk = keluar</Label>
          </g>
          {/* pejalan simpal */}
          <g opacity={walk}>
            <circle cx={wx} cy={wy} r={13} fill={C.gold} stroke="#fff" strokeWidth={2.5} />
          </g>
          {/* arah tebakan arus */}
          <g opacity={guess}>
            <Vec x1={270} y1={YT - 34} x2={350} y2={YT - 34} color={C.cyan} w={5} head={13} />
            <Label x={250} y={YT - 34} size={24} color={C.cyan} font="serif" italic anchor="end">I₁</Label>
            <g opacity={1 - flip}>
              <Vec x1={960} y1={YT - 34} x2={880} y2={YT - 34} color={C.cyan} w={5} head={13} />
            </g>
            <g opacity={flip}>
              <Vec x1={880} y1={YT - 34} x2={960} y2={YT - 34} color={C.heat} w={6} head={15} />
            </g>
            <Label x={985} y={YT - 34} size={24} color={i2col} font="serif" italic anchor="start">I₂</Label>
            <Vec x1={XM - 34} y1={330} x2={XM - 34} y2={390} color={C.cyan} w={5} head={13} />
            <Label x={XM - 50} y={300} size={24} color={C.cyan} font="serif" italic anchor="end">I₃</Label>
          </g>
          {/* panah simpal */}
          <g opacity={loops}>
            {[
              [410, 440, '1'],
              [830, 440, '2'],
            ].map(([x, y, k]) => (
              <g key={k as string} transform={`translate(${x} ${y}) rotate(${(t * 40) % 360})`}>
                <path d="M0,-70 A70,70 0 1 1 -50,-49" fill="none" stroke={C.spr} strokeWidth={4} strokeDasharray="10 8" />
                <path d="M-50,-49 l2,-18 l14,10 Z" fill={C.spr} />
              </g>
            ))}
          </g>
          {/* arus hasil */}
          <g opacity={solved}>
            <Flow pts={[[XL, YB], [XL, YT], [XM, YT]]} dist={v * I1 * t} color={C.cyan} op={0.9} gap={42} />
            <Flow pts={[[XM, YT], [XM, YB]]} dist={v * I3 * t} color={C.cyan} op={0.9} gap={42} />
            <Flow pts={[[XM, YB], [XL, YB]]} dist={v * I1 * t} color={C.cyan} op={0.9} gap={42} />
            {/* I₂ nyata: dari tengah ke kanan atas, turun lewat ε₂ (masuk ke kutub +), kembali ke bawah tengah */}
            <Flow pts={[[XM, YT], [XR, YT], [XR, YB], [XM, YB]]} dist={v * Math.abs(I2) * t} color={C.heat} op={0.9} gap={42} />
            <Label x={300} y={YT + 80} size={24} color={C.cyan} font="mono">I₁ = 2,31 A</Label>
            <Label x={XM + 30} y={540} size={24} color={C.cyan} font="mono" anchor="start">I₃ = 1,85 A</Label>
            <Label x={930} y={YT + 80} size={24} color={C.heat} font="mono">I₂ = −0,46 A</Label>
          </g>
          {/* baterai 6 V diisi */}
          <g opacity={charge}>
            <path d={`M${XR + 70},400 l-14,30 h14 l-10,30`} fill="none" stroke={C.work} strokeWidth={4} strokeLinejoin="round" />
            <Label x={XR - 30} y={575} size={22} color={C.work} anchor="end">sedang diisi</Label>
          </g>
        </g>

        {/* grafik potensial sepanjang simpal kiri */}
        <g opacity={walk}>
          <line x1={GX0} y1={GY0} x2={GX1} y2={GY0} stroke={C.faint} strokeWidth={2} />
          <path d={vGraph} fill="none" stroke={C.spr} strokeWidth={3.5} />
          <circle cx={GX0 + (GX1 - GX0) * wu} cy={GY0 - 12 * Vat(wu)} r={8} fill={C.gold} />
          <Label x={GX0} y={GY0 - 170} size={20} color={C.spr} anchor="start">potensial sepanjang simpal: +12 − 4,6 − 7,4 = 0</Label>
        </g>

        {/* neraca daya */}
        <g opacity={power}>
          {[
            {l: 'ε₁ memberi', v: 27.7, c: C.kin, x: 0},
            {l: 'ε₂ menyerap', v: 2.8, c: C.work, x: 1},
            {l: 'hambatan: kalor', v: 24.9, c: C.press, x: 2},
          ].map((b) => (
            <g key={b.l} transform={`translate(${220 + b.x * 250} 860)`}>
              <rect x={-50} y={-b.v * 7 * ramp(t, cue(8) + b.x * 0.6, cue(8) + 0.8 + b.x * 0.6)} width={100} height={b.v * 7 * ramp(t, cue(8) + b.x * 0.6, cue(8) + 0.8 + b.x * 0.6)} rx={8} fill={b.c} opacity={0.85} />
              <Label x={0} y={18} size={20} color={b.c}>{b.l}</Label>
              <Label x={0} y={-b.v * 7 - 18} size={22} color={C.ink} font="mono">{`${b.v.toFixed(1).replace('.', ',')} W`}</Label>
            </g>
          ))}
          <Label x={980} y={800} size={28} color={C.gold} font="mono">27,7 = 2,8 + 24,9 ✓</Label>
        </g>
      </Stage>

      <Board
        t={t}
        op={slot(t, 0.3, cue(3) + 0.1)}
        y={300}
        title="Dua hukum kekekalan"
        accent={C.spr}
        items={[
          {at: wordOf(0, 'kekekalan'), node: <>keduanya: hukum kekekalan</>, color: C.muted},
          {at: wordOf(1, 'pertama'), node: <>titik cabang: Σ I masuk = Σ I keluar</>, color: C.cyan},
          {at: wordOf(1, 'keluar'), node: <>muatan kekal (tidak menumpuk)</>, color: C.cyan},
          {at: wordOf(2, 'kedua'), node: <>simpal: Σ ΔV = 0 mengelilingi simpal</>, color: C.spr},
          {at: wordOf(2, 'memutar'), node: <>energi kekal (kembali ke titik awal)</>, color: C.spr},
        ]}
      />
      <Steps
        x={1490}
        y={500}
        t={t}
        op={ramp(t, cue(3) - 0.1, cue(3) + 0.6)}
        accent={C.spr}
        title="Tiga persamaan, tiga anu"
        size={25}
        rows={[
          {at: wordOf(4, 'titik'), label: 'cabang', node: <>I₁ + I₂ = I₃</>},
          {at: wordOf(4, 'Simpal', 1), label: 'simpal kiri', node: <>12 − 2I₁ − 4I₃ = 0</>},
          {at: wordOf(4, 'Simpal', 1) + 1.6, label: 'simpal kanan', node: <>6 − 3I₂ − 4I₃ = 0</>},
          {at: wordOf(5, 'nyatakan'), label: 'dari kiri', node: <>I₁ = 6,0 − 2,0 I₃</>},
          {at: wordOf(5, 'nyatakan') + 0.8, label: 'dari kanan', node: <>I₂ = 2,0 − 1,33 I₃</>},
          {at: wordOf(5, 'masukkan'), label: 'substitusi', node: <>8,0 − 3,33 I₃ = I₃</>},
          {at: wordOf(6, 'tengah'), label: 'hasil', node: <>I₃ = 1,85 A,&nbsp; I₁ = 2,31 A</>, hl: true},
          {at: wordOf(6, 'kanan'), label: 'hasil', node: <>I₂ = −0,46 A (arah terbalik)</>, hl: true},
          {at: wordOf(8, 'membuang'), label: 'neraca', node: <>27,7 W = 2,8 W + 24,9 W ✓</>},
        ]}
      />
    </AbsoluteFill>
  );
};

void mix;
