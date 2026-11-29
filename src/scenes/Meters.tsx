import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {BatterySym, Flow, Resistor, Steps, Wire, slot} from '../components/elec';
import {Frac, Label, Stage} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// 13.7 Alat ukur. A: amperemeter seri (R kecil), voltmeter paralel (R besar). B: galvanometer 1 mA / 50 Ω + shunt:
// I_g R_g = I_s R_s → R_s = (1 mA)(50 Ω)/(999 mA) ≈ 0,050 Ω (partikel: sedikit lewat G, banyak lewat shunt).
// C: gangguan alat ukur: 2 × 100 kΩ pada 10 V → 5,00 V; dengan voltmeter 100 kΩ → 100 ∥ 100 = 50 kΩ → 3,33 V.
// D: jembatan Wheatstone (R₁ = 100, R₂ = 250, R₃ = 40 Ω) seimbang → R_x = R₂R₃/R₁ = 100 Ω. Baris 4: potensiometer
// (menggantikan panel A): ε_x = 1,018 V × 72,5/50,9 = 1,450 V, galvanometer nol → tanpa arus dari sel.

const Dial: React.FC<{x: number; y: number; r: number; v: number; label: string; color: string}> = ({x, y, r, v, label, color}) => {
  // v: −1..1 (0 = tengah)
  const a = -Math.PI / 2 + v * 0.9;
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#0b1022" stroke={color} strokeWidth={3.5} />
      <path d={`M${x - r * 0.75},${y - r * 0.15} A${r * 0.78},${r * 0.78} 0 0 1 ${x + r * 0.75},${y - r * 0.15}`} fill="none" stroke={color} strokeWidth={2} opacity={0.6} />
      <line x1={x} y1={y + r * 0.2} x2={x + r * 0.78 * Math.cos(a)} y2={y + r * 0.2 + r * 0.78 * Math.sin(a)} stroke={C.gold} strokeWidth={4} strokeLinecap="round" />
      <circle cx={x} cy={y + r * 0.2} r={5} fill={C.gold} />
      <text x={x} y={y + r * 0.62} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.head} fontWeight={700} fontSize={r * 0.4} fill={color}>
        {label}
      </text>
    </g>
  );
};

export const Meters: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  const pA = ramp(t, -0.2, 0.9) * (1 - ramp(t, cue(4) - 0.3, cue(4) + 0.6, EASE_IN_OUT));
  const amm = ramp(t, wordOf(0, 'amperemeter') - 0.2, wordOf(0, 'amperemeter') + 0.6);
  const vol = ramp(t, wordOf(0, 'voltmeter') - 0.2, wordOf(0, 'voltmeter') + 0.6);
  const pB = ramp(t, cue(1) - 0.2, cue(1) + 0.8);
  const shunt = ramp(t, wordOf(1, 'sembilan') - 0.3, wordOf(1, 'sembilan') + 0.8);
  const pC = ramp(t, cue(2) - 0.2, cue(2) + 0.8);
  const attach = ramp(t, wordOf(2, 'Voltmeter') - 0.3, wordOf(2, 'Voltmeter') + 0.9, EASE_IN_OUT);
  const Vc = mix(5.0, 3.33, attach);
  const pD = ramp(t, cue(3) - 0.2, cue(3) + 0.8);
  const bal = ramp(t, wordOf(3, 'seimbang') - 0.6, wordOf(3, 'nol') + 0.4, EASE_IN_OUT);
  const pE = ramp(t, cue(4) - 0.2, cue(4) + 0.9);
  const slide = ramp(t, cue(4) + 0.6, wordOf(4, 'arus') + 0.6, EASE_IN_OUT);
  const xs = 0.30 + (0.725 - 0.30) * slide + 0.01 * Math.sin(t * 2) * (1 - slide);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* A: amperemeter & voltmeter */}
        <g opacity={pA}>
          <Wire pts={[[120, 440], [120, 230], [560, 230], [560, 440], [120, 440]]} />
          <Flow pts={[[120, 440], [120, 230], [560, 230], [560, 440], [120, 440]]} dist={50 * t} color={C.cyan} op={0.8} gap={44} />
          <BatterySym x={120} y={335} rot={90} />
          <Resistor x={340} y={230} len={110} label="beban" />
          <g opacity={amm}>
            <rect x={530} y={300} width={60} height={70} fill="#0b1022" />
            <Dial x={560} y={335} r={34} v={0.4} label="A" color={C.cyan} />
            <Label x={560} y={395} size={22} color={C.cyan}>seri</Label>
          </g>
          <g opacity={vol}>
            <Wire pts={[[270, 230], [270, 330], [300, 330]]} />
            <Wire pts={[[410, 230], [410, 330], [380, 330]]} />
            <Dial x={340} y={330} r={34} v={0.2} label="V" color={C.spr} />
            <Label x={340} y={395} size={22} color={C.spr}>paralel</Label>
          </g>
        </g>

        {/* B: galvanometer + shunt */}
        <g opacity={pB}>
          <Label x={900} y={175} size={24} color={C.gold}>galvanometer → amperemeter 1 A</Label>
          <Wire pts={[[700, 300], [760, 300]]} />
          <Wire pts={[[840, 300], [1100, 300]]} />
          <Dial x={800} y={300} r={42} v={-0.85 + 1.7 * Math.min(1, pB) * (0.5 + 0.5 * shunt) * 0.98} label="G" color={C.gold} />
          <Label x={800} y={240} size={20} color={C.gold} font="mono">1 mA · 50 Ω</Label>
          <g opacity={shunt}>
            <Wire pts={[[720, 300], [720, 430], [880, 430], [880, 300]]} />
            <Resistor x={800} y={430} len={90} h={0.3} />
            <text x={800} y={480} textAnchor="middle" fontFamily={FONT.mono} fontSize={22} fill={C.press}>shunt R<tspan baselineShift="sub" fontSize={15}>s</tspan></text>
            <Flow pts={[[700, 300], [720, 300], [720, 430], [880, 430], [880, 300], [1100, 300]]} dist={70 * t} color={C.cyan} op={0.95} gap={22} />
            <Label x={1000} y={430} size={20} color={C.cyan} font="mono" anchor="start">999 mA</Label>
          </g>
          <Flow pts={[[700, 300], [760, 300]]} dist={70 * t} color={C.cyan} op={1 - shunt} gap={22} />
          <Flow pts={[[840, 300], [1100, 300]]} dist={70 * t} color={C.cyan} op={1 - shunt} gap={22} />
          <Label x={1000} y={270} size={20} color={C.gold} font="mono" anchor="start" opacity={shunt}>1 mA lewat G</Label>
        </g>

        {/* C: gangguan voltmeter */}
        <g opacity={pC}>
          <Label x={340} y={540} size={24} color={C.gold}>alat ukur sedikit mengganggu</Label>
          <Wire pts={[[160, 840], [160, 590], [340, 590], [340, 840], [160, 840]]} />
          <BatterySym x={160} y={715} rot={90} />
          <Label x={110} y={715} size={20} color={C.ink} font="mono" anchor="end">10 V</Label>
          <Resistor x={340} y={655} rot={90} len={80} />
          <Resistor x={340} y={775} rot={90} len={80} />
          <Label x={365} y={655} size={20} color={C.gold} font="mono" anchor="start">100 kΩ</Label>
          <Label x={365} y={775} size={20} color={C.gold} font="mono" anchor="start">100 kΩ</Label>
          <g opacity={attach}>
            <Wire pts={[[340, 715], [500, 715], [500, 745]]} />
            <Wire pts={[[340, 840], [500, 840], [500, 805]]} />
            <Dial x={500} y={775} r={30} v={0.1} label="V" color={C.spr} />
          </g>
          <g transform="translate(520 640)">
            <rect x={-40} y={-26} width={160} height={52} rx={12} fill="rgba(10,16,36,0.92)" stroke={C.spr} strokeWidth={2.5} />
            <text x={40} y={2} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontSize={24} fill={C.spr}>
              {`${Vc.toFixed(2).replace('.', ',')} V`}
            </text>
          </g>
        </g>

        {/* D: jembatan Wheatstone */}
        <g opacity={pD}>
          <Label x={900} y={540} size={24} color={C.gold}>jembatan Wheatstone</Label>
          <Wire pts={[[900, 580], [760, 710], [900, 840], [1040, 710], [900, 580]]} />
          <Wire pts={[[900, 580], [900, 565], [680, 565], [680, 860], [900, 860], [900, 840]]} />
          <BatterySym x={680} y={710} rot={90} />
          <Resistor x={830} y={645} rot={-43} len={70} />
          <Resistor x={970} y={645} rot={43} len={70} />
          <Resistor x={830} y={775} rot={43} len={70} />
          <Resistor x={970} y={775} rot={-43} len={70} h={0.3} />
          <Label x={790} y={620} size={20} color={C.gold} font="mono" anchor="end">R₁ = 100</Label>
          <Label x={1010} y={620} size={20} color={C.gold} font="mono" anchor="start">R₂ = 250</Label>
          <Label x={790} y={805} size={20} color={C.gold} font="mono" anchor="end">R₃ = 40</Label>
          <text x={1010} y={812} fontFamily={FONT.mono} fontSize={20} fill={C.press}>R<tspan baselineShift="sub" fontSize={14}>x</tspan> = ?</text>
          <Wire pts={[[760, 710], [865, 710]]} />
          <Wire pts={[[935, 710], [1040, 710]]} />
          <Dial x={900} y={710} r={30} v={mix(0.75 * Math.sin(t * 2.2), 0, bal)} label="G" color={C.gold} />
          <Label x={1080} y={760} size={22} color={C.work} anchor="start" opacity={bal} font="mono">G = 0</Label>
        </g>

        {/* E: potensiometer (menggantikan panel A) */}
        <g opacity={pE}>
          <Label x={340} y={175} size={24} color={C.gold}>potensiometer kawat geser</Label>
          <rect x={120} y={300} width={440} height={10} rx={4} fill="#d8b070" />
          {Array.from({length: 11}, (_, k) => (
            <line key={k} x1={120 + k * 44} y1={318} x2={120 + k * 44} y2={k % 5 ? 328 : 336} stroke="#d8b070" strokeWidth={2} />
          ))}
          <Label x={120} y={354} size={18} color={C.muted} font="mono">0</Label>
          <Label x={560} y={354} size={18} color={C.muted} font="mono">100 cm</Label>
          <Wire pts={[[120, 305], [100, 305], [100, 230], [580, 230], [580, 305], [560, 305]]} />
          <BatterySym x={340} y={230} />
          <polygon points={`${120 + 440 * xs},296 ${110 + 440 * xs},270 ${130 + 440 * xs},270`} fill={C.gold} />
          <Wire pts={[[120 + 440 * xs, 270], [120 + 440 * xs, 250]]} />
          <Wire pts={[[120, 305], [120, 430], [240, 430]]} />
          <Wire pts={[[320, 430], [420, 430]]} />
          <Wire pts={[[480, 430], [120 + 440 * xs, 430], [120 + 440 * xs, 312]]} />
          <BatterySym x={280} y={430} />
          <text x={280} y={490} textAnchor="middle" fontFamily={FONT.serif} fontStyle="italic" fontSize={24} fill={C.kin}>ε<tspan baselineShift="sub" fontSize={16}>x</tspan></text>
          <Dial x={450} y={430} r={26} v={mix(0.6 * Math.sin(t * 2.5), 0, slide)} label="G" color={C.gold} />
          <Label x={120 + 440 * xs} y={480} size={22} color={C.gold} font="mono">{`${(100 * xs).toFixed(1).replace('.', ',')} cm`}</Label>
        </g>
      </Stage>

      <Steps
        x={1490}
        y={290}
        t={t}
        op={1}
        accent={C.cyan}
        title="Alat ukur"
        size={26}
        rows={[
          {at: wordOf(0, 'seri'), label: 'amperemeter', node: <>seri, R sangat kecil</>},
          {at: wordOf(0, 'paralel'), label: 'voltmeter', node: <>paralel, R sangat besar</>},
          {at: wordOf(1, 'sama'), label: 'shunt', node: <>R<sub>s</sub> = <Frac n="(1 mA)(50 Ω)" d="999 mA" /> ≈ 0,050 Ω</>, hl: true},
        ]}
      />
      <Steps
        x={1490}
        y={700}
        t={t}
        op={slot(t, cue(2) - 0.1, dur + 1)}
        accent={C.gold}
        size={26}
        rows={[
          {at: wordOf(2, 'tiga'), label: 'gangguan', node: <>V = 10 × <Frac n="50" d="150" /> = 3,33 V</>},
          {at: wordOf(3, 'dibagi'), label: 'jembatan', node: <>R<sub>x</sub> = <Frac n={<>R₂R₃</>} d="R₁" /> = <Frac n="250 × 40" d="100" /> = 100 Ω</>, hl: true},
          {at: wordOf(4, 'arus'), label: 'potensiometer', node: <>ε<sub>x</sub> = 1,018 × <Frac n="72,5" d="50,9" /> = 1,450 V</>, hl: true},
        ]}
      />
    </AbsoluteFill>
  );
};
