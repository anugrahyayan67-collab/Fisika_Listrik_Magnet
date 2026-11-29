import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, ramp} from '../anim';
import {BatterySym, Board, Flow, Resistor, Steps, Wire, type P} from '../components/elec';
import {Frac, Label, Stage} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// 13.2 Hukum Ohm. Rangkaian: sumber tegangan yang diputar naik, kawat logam (R = 12 Ω), amperemeter seri, voltmeter
// paralel; pembacaan V dan I berubah bersamaan dan titiknya tergambar di grafik I–V (garis lurus melalui asal).
// Baris 2: kurva tak ohmik — lampu pijar (melandai: R naik saat panas), dioda (satu arah, menyala ≈ 0,7 V).

const R0 = 12;
// grafik I–V: V −3..6 V, I −0,3..0,6 A
const GX0 = 740;
const GX1 = 1105;
const GY0 = 760;
const GY1 = 250;
const gx = (v: number) => GX0 + ((v + 3) / 9) * (GX1 - GX0);
const gy = (i: number) => GY0 - ((i + 0.4) / 1.0) * (GY0 - GY1);
const lamp = (v: number) => Math.sign(v) * 0.5 * (Math.abs(v) / 6) ** 0.55;
const diode = (v: number) => Math.min(0.6, Math.max(0, 0.0005 * (Math.exp(v * 10) - 1)));
const path = (f: (v: number) => number, v0 = -3, v1 = 6) =>
  Array.from({length: 160}, (_, k) => {
    const v = v0 + ((v1 - v0) * k) / 159;
    return `${k ? 'L' : 'M'}${gx(v).toFixed(1)},${gy(Math.max(-0.4, Math.min(0.6, f(v)))).toFixed(1)}`;
  }).join(' ');

const loop: P[] = [
  [140, 690],
  [140, 350],
  [560, 350],
  [560, 690],
  [140, 690],
];

const Meter: React.FC<{x: number; y: number; l: string; val: string; c: string}> = ({x, y, l, val, c}) => (
  <g>
    <circle cx={x} cy={y} r={30} fill="#0b1022" stroke={c} strokeWidth={3.5} />
    <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.head} fontWeight={700} fontSize={28} fill={c}>
      {l}
    </text>
    <rect x={x + 40} y={y - 22} width={128} height={44} rx={10} fill="rgba(10,16,36,0.9)" stroke={c} strokeWidth={2} />
    <text x={x + 104} y={y + 1} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontSize={24} fill={c}>
      {val}
    </text>
  </g>
);

export const Ohm: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  const circ = ramp(t, -0.2, 0.9);
  // tegangan sumber diputar: naik pelan, lalu bolak-balik halus 1–6 V
  const knob = ramp(t, cue(0) + 0.8, cue(1) + 0.6, EASE_IN_OUT);
  const V = 6 * knob * (0.75 + 0.25 * Math.cos(Math.max(0, t - cue(1) - 0.6) * 0.9));
  const I = V / R0;
  const graph = ramp(t, cue(1) - 0.2, cue(1) + 0.6);
  const lineDraw = ramp(t, cue(1) + 0.2, wordOf(1, 'lurus') + 0.6, EASE_IN_OUT);
  const nonOhm = ramp(t, wordOf(2, 'Lampu') - 0.3, wordOf(2, 'Lampu') + 1.0, EASE_IN_OUT);
  const dio = ramp(t, wordOf(2, 'dioda') - 0.3, wordOf(2, 'dioda') + 1.0, EASE_IN_OUT);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* rangkaian */}
        <g opacity={circ}>
          <Wire pts={loop} />
          <Wire pts={[[280, 350], [280, 250], [440, 250], [440, 350]]} />
          <Flow pts={loop} dist={t * 0 + 60 * (V / 6) * t} color={C.cyan} op={0.3 + 0.7 * knob} gap={46} />
          <BatterySym x={140} y={520} rot={90} />
          {/* kenop sumber */}
          <g transform="translate(70 520)">
            <circle r={22} fill="#1b2550" stroke={C.ink} strokeWidth={2.5} />
            <line x1={0} y1={0} x2={16 * Math.cos(-Math.PI * 0.75 + knob * Math.PI * 1.2 * (V / 6 / Math.max(knob, 0.001)))} y2={16 * Math.sin(-Math.PI * 0.75 + knob * Math.PI * 1.2 * (V / 6 / Math.max(knob, 0.001)))} stroke={C.gold} strokeWidth={4} strokeLinecap="round" />
          </g>
          <Resistor x={360} y={350} len={150} label="kawat logam" h={0.3 * (V / 6)} />
          <Meter x={360} y={250} l="V" val={`${V.toFixed(2).replace('.', ',')} V`} c={C.spr} />
          <Meter x={560} y={550} l="A" val={`${I.toFixed(2).replace('.', ',')} A`} c={C.cyan} />
          <Label x={350} y={770} size={30} color={C.gold} font="serif" italic opacity={ramp(t, wordOf(0, 'hambatan') - 0.2, wordOf(0, 'hambatan') + 0.6)}>
            {`R = V / I = ${R0} Ω`}
          </Label>
          <Label x={350} y={815} size={22} color={C.muted} opacity={ramp(t, wordOf(0, 'hambatan') - 0.2, wordOf(0, 'hambatan') + 0.6)}>
            tetap berapa pun tegangannya (logam, suhu tetap)
          </Label>
        </g>

        {/* grafik I–V */}
        <g opacity={graph}>
          <line x1={GX0} y1={gy(0)} x2={GX1 + 20} y2={gy(0)} stroke={C.faint} strokeWidth={2.5} />
          <line x1={gx(0)} y1={GY0} x2={gx(0)} y2={GY1 - 20} stroke={C.faint} strokeWidth={2.5} />
          <Label x={GX1 + 10} y={gy(0) + 30} size={24} color={C.muted} font="serif" italic>V</Label>
          <Label x={gx(0) + 18} y={GY1 - 18} size={24} color={C.muted} font="serif" italic anchor="start">I</Label>
          {[2, 4, 6].map((v) => (
            <Label key={v} x={gx(v)} y={gy(0) + 28} size={18} color={C.muted} font="mono">{`${v}`}</Label>
          ))}
          {/* garis ohmik */}
          <path d={path((v) => v / R0)} fill="none" stroke={C.gold} strokeWidth={5} pathLength={100} strokeDasharray="100 100" strokeDashoffset={100 * (1 - lineDraw)} />
          <circle cx={gx(V)} cy={gy(I)} r={11} fill={C.gold} stroke="#0b1022" strokeWidth={3} />
          <Label x={gx(5.4)} y={gy(5.4 / R0) - 30} size={24} color={C.gold} opacity={lineDraw}>ohmik: lurus</Label>
          {/* lampu pijar */}
          <g opacity={nonOhm}>
            <path d={path(lamp)} fill="none" stroke={C.kin} strokeWidth={4.5} />
            <circle cx={gx(V)} cy={gy(lamp(V))} r={9} fill={C.kin} stroke="#0b1022" strokeWidth={3} />
            <Label x={gx(3.2)} y={gy(lamp(3.2)) - 30} size={24} color={C.kin} anchor="end">lampu pijar</Label>
          </g>
          {/* dioda */}
          <g opacity={dio}>
            <path d={path(diode, -3, 0.71)} fill="none" stroke={C.cyan} strokeWidth={4.5} />
            <Label x={gx(0.9)} y={gy(0.52)} size={24} color={C.cyan} anchor="start">dioda</Label>
            <Label x={gx(-1.5)} y={gy(0) + 30} size={20} color={C.cyan}>tertutup</Label>
          </g>
        </g>
      </Stage>

      <Steps
        x={1490}
        y={270}
        t={t}
        op={1}
        accent={C.gold}
        title="Hambatan"
        size={30}
        rows={[
          {at: wordOf(0, 'hambatan'), label: 'definisi', node: <>R = <Frac n="V" d="I" /></>},
          {at: wordOf(0, 'ohm'), label: 'satuan', node: <>1 Ω = 1 V/A</>},
          {at: wordOf(1, 'lurus'), label: 'hukum Ohm', node: <>I ∝ V (R tetap)</>, hl: true},
        ]}
      />
      <Board
        t={t}
        op={1}
        y={680}
        title="Sifat bahan, bukan hukum alam"
        accent={C.kin}
        items={[
          {at: wordOf(2, 'sifat'), node: <>ohmik hanya untuk bahan tertentu</>, color: C.gold},
          {at: wordOf(2, 'Lampu'), node: <>lampu pijar: R naik saat filamen panas</>, color: C.kin},
          {at: wordOf(2, 'dioda'), node: <>dioda: mengalir satu arah saja</>, color: C.cyan},
          {at: wordOf(2, 'larutan'), node: <>elektrolit pada V rendah: tak ohmik</>, color: C.work},
        ]}
      />
    </AbsoluteFill>
  );
};
