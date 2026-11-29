import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {BatterySym, CapSym, Flow, Plan, Resistor, Steps, Wire, slot, type P} from '../components/elec';
import {Frac, Label, Stage, Sup} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// 13.8 Rangkaian RC. Saklar menutup → arus awal ε/R terbesar, V_C naik ε(1 − e^(−t/τ)), I turun; grafik tergambar
// langsung (1 τ = 2 detik layar). τ = RC; 63 % pada 1 τ; penuh praktis pada 5 τ. Contoh 100 µF, 10 kΩ, 12 V →
// τ = 1,0 s, V(2 s) = 12(1 − e⁻²) ≈ 10,4 V (peta berpikir). Pengosongan defibrilator 70 µF lewat 50 Ω: τ = 3,5 ms,
// I₀ = 100 A, 1 % setelah τ ln 100 ≈ 16 ms. Membran saraf: τ ≈ 10 ms.

const ten = (e: number | string) => (
  <>
    10<Sup>{e}</Sup>
  </>
);
const LOOP: P[] = [
  [120, 470],
  [120, 230],
  [560, 230],
  [560, 470],
  [120, 470],
];
const TV = 3.5; // detik layar per τ

export const Rc: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  const sIn = ramp(t, -0.2, 0.9);
  const tc = wordOf(0, 'besar') - 0.2; // saklar menutup saat 'arus paling besar'; pengisian sepanjang baris 1
  const close = ramp(t, tc - 0.5, tc);
  const u = Math.max(0, (t - tc) / TV); // waktu dalam satuan τ
  const Vc = 12 * (1 - Math.exp(-u));
  const Ir = Math.exp(-u) * close; // relatif terhadap I₀
  const graph = ramp(t, cue(1) - 0.3, cue(1) + 0.5);
  const tauMark = ramp(t, wordOf(2, 'tau') - 0.2, wordOf(2, 'tau') + 0.6);
  const five = ramp(t, wordOf(2, 'lima') - 0.2, wordOf(2, 'lima') + 0.6);
  // pengosongan & membran
  const dis = ramp(t, cue(4) - 0.2, cue(4) + 0.8);
  const nerve = ramp(t, cue(5) - 0.2, cue(5) + 0.8);
  const dU = Math.max(0, (t - (cue(4) + 0.8)) / 1.6); // τ peluruhan (layar)

  const GX0 = 650;
  const GX1 = 1120;
  const GY0 = 480;
  const GH = 240;
  const gx = (uu: number) => GX0 + (uu / 5) * (GX1 - GX0);
  const vy = (v: number) => GY0 - (v / 12) * GH;
  const uMax = Math.min(5, u);
  const vPath = Array.from({length: 120}, (_, k) => {
    const uu = (uMax * k) / 119;
    return `${k ? 'L' : 'M'}${gx(uu).toFixed(1)},${vy(12 * (1 - Math.exp(-uu))).toFixed(1)}`;
  }).join(' ');
  const iPath = Array.from({length: 120}, (_, k) => {
    const uu = (uMax * k) / 119;
    return `${k ? 'L' : 'M'}${gx(uu).toFixed(1)},${vy(12 * Math.exp(-uu)).toFixed(1)}`;
  }).join(' ');

  // grafik peluruhan bawah
  const DX0 = 160;
  const DX1 = 600;
  const DY0 = 860;
  const DH = 200;
  const dMax = Math.min(5, dU);
  const dPath = Array.from({length: 100}, (_, k) => {
    const uu = (dMax * k) / 99;
    return `${k ? 'L' : 'M'}${(DX0 + (uu / 5) * (DX1 - DX0)).toFixed(1)},${(DY0 - DH * Math.exp(-uu)).toFixed(1)}`;
  }).join(' ');

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* rangkaian RC */}
        <g opacity={sIn}>
          <Wire pts={LOOP} />
          <Flow pts={LOOP} dist={70 * TV * (1 - Math.exp(-u))} color={C.cyan} op={0.9 * Math.min(1, Ir * 3 + 0.0)} gap={44} />
          <BatterySym x={120} y={350} rot={90} />
          <Label x={70} y={350} size={22} color={C.ink} font="mono" anchor="end">12 V</Label>
          {/* saklar */}
          <rect x={210} y={215} width={80} height={30} fill={C.bg} />
          <circle cx={215} cy={230} r={6} fill={C.ink} />
          <circle cx={285} cy={230} r={6} fill={C.ink} />
          <line x1={215} y1={230} x2={215 + 70 * Math.cos(mix(-0.6, 0, close))} y2={230 + 70 * Math.sin(mix(-0.6, 0, close))} stroke={C.ink} strokeWidth={5} strokeLinecap="round" />
          <Resistor x={420} y={230} len={100} label="R" h={0.6 * Ir} />
          <CapSym x={560} y={350} rot={90} q={Vc / 12} />
          <Label x={600} y={350} size={24} color={C.gold} font="serif" italic anchor="start">C</Label>
          <g transform="translate(340 360)">
            <rect x={-120} y={-30} width={240} height={60} rx={14} fill="rgba(10,16,36,0.9)" stroke={C.gold} strokeWidth={2} />
            <text x={0} y={2} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontSize={26} fill={C.gold}>
              V<tspan baselineShift="sub" fontSize={17}>C</tspan>{` = ${Vc.toFixed(1).replace('.', ',')} V`}
            </text>
          </g>
          <Label x={340} y={425} size={22} color={C.cyan} font="mono">{`I = ${(1.2 * Ir).toFixed(2).replace('.', ',')} mA`}</Label>
        </g>

        {/* grafik V_C dan I */}
        <g opacity={graph}>
          <line x1={GX0} y1={GY0} x2={GX1 + 20} y2={GY0} stroke={C.faint} strokeWidth={2.5} />
          <line x1={GX0} y1={GY0} x2={GX0} y2={GY0 - GH - 20} stroke={C.faint} strokeWidth={2.5} />
          <line x1={GX0} y1={vy(12)} x2={GX1} y2={vy(12)} stroke={C.gold} strokeWidth={1.5} strokeDasharray="6 6" opacity={0.6} />
          <Label x={GX0 - 10} y={vy(12)} size={18} color={C.gold} font="mono" anchor="end">12 V</Label>
          <path d={vPath} fill="none" stroke={C.gold} strokeWidth={4.5} />
          <path d={iPath} fill="none" stroke={C.cyan} strokeWidth={3.5} strokeDasharray="10 6" />
          <text x={GX1 - 10} y={vy(12) + 34} textAnchor="end" fontFamily={FONT.head} fontSize={22} fill={C.gold}>V<tspan baselineShift="sub" fontSize={15}>C</tspan> naik</text>
          <Label x={GX1 - 10} y={GY0 - 26} size={22} color={C.cyan} anchor="end">I turun</Label>
          {[1, 2, 3, 4, 5].map((k) => (
            <g key={k} opacity={k === 1 ? tauMark : five}>
              <line x1={gx(k)} y1={GY0} x2={gx(k)} y2={GY0 + 10} stroke={C.ink} strokeWidth={2} />
              <Label x={gx(k)} y={GY0 + 28} size={18} color={C.muted} font="mono">{`${k}τ`}</Label>
            </g>
          ))}
          <g opacity={tauMark}>
            <line x1={gx(1)} y1={GY0} x2={gx(1)} y2={vy(12 * 0.632)} stroke={C.press} strokeWidth={2.5} strokeDasharray="6 5" />
            <line x1={GX0} y1={vy(12 * 0.632)} x2={gx(1)} y2={vy(12 * 0.632)} stroke={C.press} strokeWidth={2.5} strokeDasharray="6 5" />
            <Label x={gx(1) + 12} y={vy(12 * 0.632) - 16} size={22} color={C.press} anchor="start" font="mono">63 %</Label>
          </g>
        </g>

        {/* kapasitor diperbesar: muatan terkumpul (baris 0–3) */}
        <g opacity={sIn * (1 - dis)}>
          <Label x={360} y={560} size={22} color={C.muted}>kapasitor diperbesar: muatan menumpuk</Label>
          <rect x={180} y={600} width={360} height={14} rx={5} fill={C.heat} opacity={0.9} />
          <rect x={180} y={800} width={360} height={14} rx={5} fill={C.pot} opacity={0.9} />
          {Array.from({length: 12}, (_, k) => {
            const on = Math.max(0, Math.min(1, (Vc / 12) * 12 - k));
            return (
              <g key={k} opacity={on}>
                <text x={195 + k * 30} y={592} textAnchor="middle" fontFamily={FONT.head} fontWeight={700} fontSize={24} fill={C.heat}>+</text>
                <text x={195 + k * 30} y={842} textAnchor="middle" fontFamily={FONT.head} fontWeight={700} fontSize={26} fill={C.pot}>−</text>
              </g>
            );
          })}
          {Array.from({length: 7}, (_, k) => (
            <line key={`e${k}`} x1={205 + k * 52} y1={620} x2={205 + k * 52} y2={794} stroke={C.force} strokeWidth={2.5} opacity={0.6 * (Vc / 12)} />
          ))}
          <Label x={600} y={707} size={24} color={C.gold} font="mono" anchor="start">{`Q ∝ V = ${Vc.toFixed(1).replace('.', ',')} V`}</Label>
        </g>

        {/* pengosongan defibrilator */}
        <g opacity={dis}>
          <line x1={DX0} y1={DY0} x2={DX1 + 16} y2={DY0} stroke={C.faint} strokeWidth={2.5} />
          <line x1={DX0} y1={DY0} x2={DX0} y2={DY0 - DH - 16} stroke={C.faint} strokeWidth={2.5} />
          <path d={dPath} fill="none" stroke={C.heat} strokeWidth={4.5} />
          <Label x={DX0 + 10} y={DY0 - DH - 22} size={22} color={C.heat} anchor="start">defibrilator: 5000 V, 70 µF, dada 50 Ω</Label>
          <Label x={DX0 + (1 / 5) * (DX1 - DX0)} y={DY0 + 26} size={18} color={C.muted} font="mono">3,5 ms</Label>
          <g opacity={ramp(t, wordOf(4, 'enam') - 0.2, wordOf(4, 'enam') + 0.5)}>
            <line x1={DX0 + (4.6 / 5) * (DX1 - DX0)} y1={DY0} x2={DX0 + (4.6 / 5) * (DX1 - DX0)} y2={DY0 - 40} stroke={C.gold} strokeWidth={2.5} />
            <Label x={DX0 + (4.6 / 5) * (DX1 - DX0)} y={DY0 + 26} size={18} color={C.gold} font="mono">16 ms: 1 %</Label>
          </g>
          {/* jantung yang menerima kejutan */}
          <g transform={`translate(645 770) scale(${1.4 + 0.2 * Math.exp(-dU * 2) * Math.sin(t * 20)})`}>
            <path d="M0,14 C-26,-4 -18,-26 0,-12 C18,-26 26,-4 0,14 Z" fill={C.heat} opacity={0.85} />
          </g>
        </g>

        {/* membran saraf: kapasitor + hambatan bocor */}
        <g opacity={nerve}>
          <rect x={700} y={640} width={420} height={60} fill="#d9a35b" opacity={0.2} />
          {Array.from({length: 12}, (_, k) => (
            <g key={k}>
              <circle cx={720 + k * 35} cy={646} r={9} fill="#e6b873" />
              <circle cx={720 + k * 35} cy={694} r={9} fill="#e6b873" />
            </g>
          ))}
          <CapSym x={800} y={790} rot={90} q={0.6} />
          <Resistor x={1000} y={790} rot={90} len={70} />
          <Wire pts={[[800, 740], [800, 730], [1000, 730], [1000, 745]]} />
          <Wire pts={[[800, 840], [800, 850], [1000, 850], [1000, 835]]} />
          <Label x={910} y={620} size={22} color="#e6b873">membran sel saraf</Label>
          <Label x={910} y={880} size={22} color={C.gold} font="mono">τ = RC ≈ 10 ms</Label>
        </g>
      </Stage>

      <Steps
        x={1490}
        y={290}
        t={t}
        op={slot(t, 0.3, cue(3) + 0.1)}
        accent={C.gold}
        title="Rangkaian RC"
        size={26}
        rows={[
          {at: wordOf(0, 'besar'), label: 'awal', node: <>I₀ = <Frac n="ε" d="R" /></>},
          {at: wordOf(1, 'lambat'), label: 'pengisian', node: <>V<sub>C</sub> = ε (1 − e<Sup>−t/τ</Sup>)</>},
          {at: wordOf(2, 'tau'), label: 'tetapan waktu', node: <>τ = R C</>, hl: true},
          {at: wordOf(2, 'enam'), label: 't = τ', node: <>1 − e⁻¹ ≈ 63 %</>},
        ]}
      />
      <Stage>
        <Plan
          t={t}
          op={ramp(t, cue(3) - 0.1, cue(3) + 0.6)}
          title="PETA BERPIKIR"
          nodes={[
            {id: 'V', label: 'V setelah 2 s', value: '≈ 10,4 V', x: 1490, y: 190, ask: wordOf(3, 'Ditanya'), solve: wordOf(3, 'koma'), w: 230},
            {id: 'T', label: 'τ', value: '1,0 s', x: 1490, y: 320, ask: wordOf(3, 'tau'), solve: wordOf(3, 'satu', 1), w: 190},
            {id: 'R', label: 'R (Ω)', value: '10⁴ Ω', x: 1350, y: 450, ask: wordOf(3, 'SI', 3), given: true, w: 190},
            {id: 'C', label: 'C (F)', value: '10⁻⁴ F', x: 1630, y: 450, ask: wordOf(3, 'SI', 3) + 0.3, given: true, w: 190},
          ]}
          edges={[
            ['T', 'V'],
            ['R', 'T'],
            ['C', 'T'],
          ]}
        />
      </Stage>
      <Steps
        x={1490}
        y={700}
        t={t}
        op={slot(t, cue(3) - 0.1, cue(4) + 0.1)}
        accent={C.gold}
        size={26}
        rows={[
          {at: wordOf(3, 'SI', 3), label: 'satuan', node: <>R = 10 kΩ = {ten(4)} Ω</>},
          {at: wordOf(3, 'SI', 3) + 0.8, label: 'satuan', node: <>C = 100 µF = {ten('−4')} F</>},
          {at: wordOf(3, 'satu', 1), label: 'τ', node: <>τ = ({ten(4)})({ten('−4')}) = 1,0 s</>},
          {at: wordOf(3, 'koma'), label: 'hitung', node: <>V = 12 (1 − e⁻²) ≈ 10,4 V</>, hl: true},
        ]}
      />
      <Steps
        x={1490}
        y={700}
        t={t}
        op={ramp(t, cue(4) - 0.1, cue(4) + 0.6)}
        accent={C.heat}
        title="Pengosongan"
        size={26}
        rows={[
          {at: wordOf(4, 'tiga'), label: 'τ', node: <>τ = (50)(70 × {ten('−6')}) = 3,5 ms</>},
          {at: wordOf(4, 'seratus'), label: 'arus awal', node: <>I₀ = <Frac n="5000" d="50" /> = 100 A</>},
          {at: wordOf(4, 'enam'), label: 'sampai 1 %', node: <>t = τ ln 100 ≈ 16 ms</>, hl: true},
          {at: wordOf(5, 'sepuluh'), label: 'saraf', node: <>τ ≈ 10 ms</>},
        ]}
      />
    </AbsoluteFill>
  );
};
