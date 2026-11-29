import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp, rand} from '../anim';
import {BatterySym, Ion, Plan, Steps, slot} from '../components/elec';
import {Frac, Label, Stage, Sup} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// 13.10 Elektrolisis & Faraday. Sel CuSO₄: elektron dari sumber masuk katode (−), Cu²⁺ bergerak ke katode dan
// mengendap (lapisan tembaga menebal sebanding Q). n = Q/(zF). Contoh 2,0 A × 30 menit = 3600 C → 0,0187 mol →
// 1,19 g Cu (peta berpikir). Kulometri: neraca ⇄ amperemeter + jam. Aluminium 1 ton: Q = 3nF ≈ 1,07×10¹⁰ C,
// pada 4,5 V ≈ 13 400 kWh. Air: tabung Hofmann H₂ : O₂ = 2 : 1 (2 e⁻ per H₂, 4 e⁻ per O₂).

const ten = (e: number | string) => (
  <>
    10<Sup>{e}</Sup>
  </>
);
const mod = (x: number, m: number) => ((x % m) + m) % m;
const CX0 = 160;
const CX1 = 820;
const CY0 = 330;
const CY1 = 720;

export const Electrolysis: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  const sIn = ramp(t, -0.2, 0.9);
  const toInset = ramp(t, cue(4) - 0.4, cue(4) + 1.0, EASE_IN_OUT); // sel mengecil, aluminium & Hofmann masuk
  const plate = Math.min(1, Math.max(0, (t - (cue(0) + 1.0)) / (cue(3) - cue(0)))); // tebal endapan ∝ Q
  const coul = ramp(t, cue(3) - 0.2, cue(3) + 0.8) * (1 - ramp(t, cue(4) - 0.3, cue(4) + 0.4));
  const alum = ramp(t, cue(4) - 0.1, cue(4) + 0.9) * (1 - ramp(t, cue(5) - 0.4, cue(5) + 0.4));
  const recyc = ramp(t, wordOf(4, 'daur') - 0.3, wordOf(4, 'daur') + 0.6);
  const hof = ramp(t, cue(5) - 0.2, cue(5) + 0.9);
  const gas = Math.min(1, Math.max(0, (t - cue(5) - 0.8) / 8));

  const L = CX1 - CX0 - 180;
  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* sel elektrolisis CuSO₄ */}
        <g opacity={sIn} transform={`translate(${mix(0, 40, toInset)} ${mix(0, 110, toInset)}) scale(${mix(1, 0.42, toInset)})`}>
          <rect x={CX0 - 50} y={CY0 - 200} width={CX1 - CX0 + 100} height={CY1 - CY0 + 260} rx={30} fill="rgba(10,16,36,0.7)" stroke={C.faint} strokeWidth={5} opacity={toInset} />
          <path d={`M${CX0},${CY0 - 30} L${CX0},${CY1 - 20} Q${CX0},${CY1} ${CX0 + 20},${CY1} L${CX1 - 20},${CY1} Q${CX1},${CY1} ${CX1},${CY1 - 20} L${CX1},${CY0 - 30}`} fill="#2f7fd0" fillOpacity={0.32} stroke="#c8d3f0" strokeWidth={4} />
          {/* anode tembaga (+) dan katode (−) dengan endapan */}
          <rect x={CX0 + 40} y={CY0 - 70} width={26} height={CY1 - CY0} rx={4} fill="#c07a45" />
          <rect x={CX1 - 66} y={CY0 - 70} width={26} height={CY1 - CY0} rx={4} fill="#8a96c8" />
          <rect x={CX1 - 66 - 18 * plate} y={CY0 + 10} width={18 * plate} height={CY1 - CY0 - 90} rx={4} fill="#e09060" />
          <Label x={CX0 + 53} y={CY0 - 96} size={28} color={C.heat}>+</Label>
          <Label x={CX1 - 53} y={CY0 - 96} size={28} color={C.pot}>−</Label>
          <path d={`M${CX0 + 53},${CY0 - 70} L${CX0 + 53},${CY0 - 140} L${(CX0 + CX1) / 2 - 40},${CY0 - 140}`} fill="none" stroke="#7f8bb8" strokeWidth={3} />
          <path d={`M${(CX0 + CX1) / 2 + 40},${CY0 - 140} L${CX1 - 53},${CY0 - 140} L${CX1 - 53},${CY0 - 70}`} fill="none" stroke="#7f8bb8" strokeWidth={3} />
          <BatterySym x={(CX0 + CX1) / 2} y={CY0 - 140} />
          {/* elektron di kawat menuju katode */}
          {Array.from({length: 5}, (_, k) => {
            const u = mod(t * 0.35 + k / 5, 1);
            return <circle key={k} cx={mix((CX0 + CX1) / 2 + 40, CX1 - 53, Math.min(1, u * 1.6))} cy={u < 0.625 ? CY0 - 140 : mix(CY0 - 140, CY0 - 70, (u - 0.625) / 0.375)} r={6} fill={C.pot} opacity={Math.min(1, u * 10, (1 - u) * 10)} />;
          })}
          {/* Cu²⁺ hanyut ke katode, SO₄²⁻ ke anode */}
          {Array.from({length: 18}, (_, k) => {
            const cu = k % 2 === 0;
            const x = CX0 + 90 + mod(rand(k * 5 + 1) * L + (cu ? 30 : -30) * t, L);
            const y = CY0 + 40 + rand(k * 9 + 2) * (CY1 - CY0 - 80) + 6 * Math.sin(t * 1.3 + k);
            const fade = Math.min(1, (x - CX0 - 90) / 40, (CX0 + 90 + L - x) / 40);
            return <Ion key={k} x={x} y={y} r={cu ? 17 : 21} label={cu ? 'Cu²⁺' : ''} color={cu ? '#e09060' : C.spr} t={t} op={Math.max(0, fade)} />;
          })}
          <Label x={(CX0 + CX1) / 2} y={CY1 + 40} size={24} color={C.muted}>CuSO₄: Cu²⁺ + 2e⁻ → Cu (mengendap di katode)</Label>
        </g>

        {/* kulometri: neraca → amperemeter + jam */}
        <g opacity={coul}>
          <g opacity={1 - ramp(t, wordOf(3, 'menggantikan') - 0.2, wordOf(3, 'menggantikan') + 0.8)}>
            <path d="M940,700 L1100,700 M1020,700 L1020,560 M940,600 L1100,600" stroke={C.muted} strokeWidth={4} />
            <path d="M940,600 l-20,40 h40 Z M1100,600 l-20,40 h40 Z" fill="none" stroke={C.muted} strokeWidth={3} />
            <Label x={1020} y={740} size={22} color={C.muted}>neraca</Label>
          </g>
          <g opacity={ramp(t, wordOf(3, 'menggantikan') - 0.2, wordOf(3, 'menggantikan') + 0.8)}>
            <circle cx={960} cy={620} r={44} fill="#0b1022" stroke={C.cyan} strokeWidth={4} />
            <text x={960} y={622} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.head} fontWeight={700} fontSize={30} fill={C.cyan}>A</text>
            <circle cx={1080} cy={620} r={44} fill="#0b1022" stroke={C.gold} strokeWidth={4} />
            <line x1={1080} y1={620} x2={1080 + 32 * Math.sin(t * 2)} y2={620 - 32 * Math.cos(t * 2)} stroke={C.gold} strokeWidth={4} strokeLinecap="round" />
            <Label x={1020} y={700} size={22} color={C.cyan}>kulometri</Label>
          </g>
        </g>

        {/* aluminium 1 ton */}
        <g opacity={alum}>
          <g transform="translate(720 380)">
            <path d="M-170,-40 L120,-40 L190,-90 L-100,-90 Z" fill="#d6dce8" />
            <path d="M120,-40 L190,-90 L190,40 L120,90 Z" fill="#a8b0c2" />
            <rect x={-170} y={-40} width={290} height={130} fill="#c2c9d8" />
            <text x={-25} y={30} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.head} fontWeight={700} fontSize={40} fill="#3a4260">Al · 1 ton</text>
          </g>
          {Array.from({length: 6}, (_, k) => {
            const ph = mod(t * 0.6 + k / 6, 1);
            return <path key={k} d={`M${560 + k * 60},${560 - 80 * ph} l-10,20 h14 l-8,18`} fill="none" stroke={C.force} strokeWidth={3} opacity={Math.sin(Math.PI * ph)} />;
          })}
          <Label x={720} y={620} size={28} color={C.gold} font="mono">Q ≈ 1,07 × 10¹⁰ C · ≈ 13 400 kWh</Label>
          <g opacity={recyc} transform="translate(720 720)">
            <rect x={-26} y={-44} width={52} height={88} rx={10} fill="#c2c9d8" stroke="#8a96c8" strokeWidth={3} />
            <path d="M-70,0 A70,70 0 1 1 60,36" fill="none" stroke={C.work} strokeWidth={5} />
            <path d="M60,36 l2,-22 l16,14 Z" fill={C.work} />
            <Label x={110} y={0} size={24} color={C.work} anchor="start">daur ulang: hemat hampir semua energi</Label>
          </g>
        </g>

        {/* tabung Hofmann */}
        <g opacity={hof}>
          <rect x={560} y={240} width={90} height={500} rx={20} fill="rgba(58,168,255,0.12)" stroke="#c8d3f0" strokeWidth={4} />
          <rect x={860} y={240} width={90} height={500} rx={20} fill="rgba(58,168,255,0.12)" stroke="#c8d3f0" strokeWidth={4} />
          <path d="M650,700 L860,700" stroke="#c8d3f0" strokeWidth={4} />
          {/* kolom gas: H₂ dua kali O₂ */}
          <rect x={564} y={244} width={82} height={300 * gas} rx={16} fill="#eef3ff" opacity={0.35} />
          <rect x={864} y={244} width={82} height={150 * gas} rx={16} fill="#ff8a8a" opacity={0.35} />
          {Array.from({length: 10}, (_, k) => {
            const ph = mod(t * 0.5 + k / 10, 1);
            return (
              <g key={k} opacity={Math.sin(Math.PI * ph)}>
                <circle cx={590 + (k % 3) * 18} cy={700 - (700 - 260 - 300 * gas) * ph} r={5} fill="#eef3ff" />
                {k % 2 ? <circle cx={890 + (k % 3) * 18} cy={700 - (700 - 260 - 150 * gas) * ph} r={5} fill="#ff9a9a" /> : null}
              </g>
            );
          })}
          <Label x={605} y={210} size={30} color="#eef3ff">H₂</Label>
          <Label x={905} y={210} size={30} color="#ff9a9a">O₂</Label>
          <Label x={605} y={780} size={22} color={C.pot}>katode (−)</Label>
          <Label x={905} y={780} size={22} color={C.heat}>anode (+)</Label>
          <Label x={755} y={460} size={34} color={C.gold} font="mono" opacity={ramp(t, wordOf(5, 'dua', 2) - 0.2, wordOf(5, 'dua', 2) + 0.6)}>2 : 1</Label>
        </g>
      </Stage>

      <Steps
        x={1490}
        y={290}
        t={t}
        op={slot(t, 0.3, cue(2) + 0.1)}
        accent={C.press}
        title="Hukum Faraday"
        size={28}
        rows={[
          {at: wordOf(0, 'sebanding'), label: 'zat', node: <>n ∝ Q</>},
          {at: wordOf(1, 'Jumlah'), label: 'mol', node: <>n = <Frac n="Q" d="z F" /></>, hl: true},
          {at: wordOf(1, 'Faraday'), label: 'F', node: <>96 485 C/mol e⁻</>},
        ]}
      />
      <Stage>
        <Plan
          t={t}
          op={slot(t, cue(2) - 0.1, cue(4) + 0.1)}
          title="PETA BERPIKIR"
          nodes={[
            {id: 'm', label: 'massa Cu', value: '1,19 g', x: 1490, y: 190, ask: wordOf(2, 'Ditanya'), solve: wordOf(2, 'gram'), w: 210},
            {id: 'n', label: 'mol n', value: '0,0187 mol', x: 1490, y: 300, ask: wordOf(2, 'butuh', 0), solve: wordOf(2, 'delapan'), w: 210},
            {id: 'Q', label: 'muatan Q', value: '3600 C', x: 1490, y: 410, ask: wordOf(2, 'butuh', 1), solve: wordOf(2, 'Jalan') + 0.8, w: 210},
            {id: 'I', label: 'I', value: '2,0 A', x: 1360, y: 520, ask: wordOf(2, 'arus', 1), given: true, w: 170},
            {id: 't', label: 't (s)', value: '1800 s', x: 1620, y: 520, ask: wordOf(2, 'detik'), solve: wordOf(2, 'detik') + 0.6, w: 170},
          ]}
          edges={[
            ['n', 'm'],
            ['Q', 'n'],
            ['I', 'Q'],
            ['t', 'Q'],
          ]}
        />
      </Stage>
      <Steps
        x={1490}
        y={760}
        t={t}
        op={slot(t, cue(2) - 0.1, cue(4) + 0.1)}
        accent={C.gold}
        size={25}
        rows={[
          {at: wordOf(2, 'detik') + 0.6, label: 'satuan', node: <>30 menit = 1800 s,&nbsp; Q = (2,0)(1800) = 3600 C</>},
          {at: wordOf(2, 'delapan'), label: 'mol', node: <>n = <Frac n="3600" d="(2)(96 485)" /> ≈ 0,0187 mol</>},
          {at: wordOf(2, 'gram'), label: 'massa', node: <>m = (0,0187)(63,55) ≈ 1,19 g</>, hl: true},
        ]}
      />
      <Steps
        x={1490}
        y={480}
        t={t}
        op={ramp(t, cue(4) - 0.1, cue(4) + 0.6)}
        accent={C.gold}
        title="Elektrolisis skala industri"
        size={26}
        rows={[
          {at: wordOf(4, 'ton'), label: 'Al³⁺ + 3e⁻', node: <>n = <Frac n={<>{ten(6)} g</>} d="26,98 g/mol" /> ≈ 3,7 × {ten(4)} mol</>},
          {at: wordOf(4, 'miliar'), label: 'muatan', node: <>Q = 3 n F ≈ 1,07 × {ten(10)} C</>},
          {at: wordOf(4, 'kilowatt'), label: 'energi', node: <>E = Q V ≈ 4,8 × {ten(10)} J ≈ 13 400 kWh</>, hl: true},
          {at: wordOf(5, 'empat'), label: 'air', node: <>H₂: 2 e⁻,&nbsp; O₂: 4 e⁻ → V(H₂) : V(O₂) = 2 : 1</>, hl: true},
        ]}
      />
    </AbsoluteFill>
  );
};
