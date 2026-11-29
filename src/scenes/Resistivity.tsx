import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {Steps, slot} from '../components/elec';
import {integ} from '../components/flowwire';
import {Frac, Label, Stage, Sup} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// 13.2 Hambat jenis & suhu. Kawat tembaga yang memanjang / menebal dengan pembacaan R = ρL/A langsung; keping
// hambat jenis beberapa bahan. Contoh: Cu 10 m, 1 mm² → 0,17 Ω; ditarik 2× panjang (volume tetap → A/2) → R × 4.
// Termometer platina: R₀ = 100 Ω (0 °C), α = 0,00392 /°C, R = 138,5 Ω → T ≈ 98 °C (grafik R–T garis lurus).

const ten = (e: number | string) => (
  <>
    10<Sup>{e}</Sup>
  </>
);
const MATS = [
  {l: 'tembaga', v: '1,68×10⁻⁸', c: '#e0a070'},
  {l: 'aluminium', v: '2,65×10⁻⁸', c: '#c8d0e0'},
  {l: 'besi', v: '9,7×10⁻⁸', c: '#9aa3b5'},
  {l: 'nikrom', v: '1,1×10⁻⁶', c: '#d98fb0'},
];

export const Resistivity: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  // faktor panjang & luas
  const longer = ramp(t, wordOf(0, 'panjang') - 0.3, wordOf(0, 'panjang') + 0.9, EASE_IN_OUT) * (1 - ramp(t, wordOf(0, 'luas') - 0.4, wordOf(0, 'luas') + 0.4, EASE_IN_OUT));
  const thicker = ramp(t, wordOf(0, 'luas') - 0.2, wordOf(0, 'luas') + 0.9, EASE_IN_OUT) * (1 - ramp(t, wordOf(0, 'hambat', 1) - 0.2, wordOf(0, 'hambat', 1) + 0.6, EASE_IN_OUT));
  const pull = ramp(t, wordOf(2, 'ditarik') - 0.2, wordOf(2, 'empat') + 0.4, EASE_IN_OUT) * (1 - ramp(t, cue(3) - 0.2, cue(3) + 0.8, EASE_IN_OUT));
  const Lf = (1 + 0.6 * longer) * (1 + pull);
  const Af = (1 + 1.0 * thicker) / (1 + pull);
  const R = (0.168 * Lf) / Af;
  const L0 = 420;
  const len = L0 * Lf;
  const dia = 64 * Math.sqrt(Af);
  const WX = 600;
  const WY = 350;
  const wIn = ramp(t, -0.2, 0.9);
  const eDist = 40 * integ(t, 0.2, 1.4);
  const chips = ramp(t, wordOf(0, 'sidik') - 0.3, wordOf(0, 'sidik') + 0.8) * (1 - ramp(t, cue(3) - 0.4, cue(3) + 0.4));
  const ex = ramp(t, cue(1) - 0.1, cue(1) + 0.6);

  // termometer platina
  const thermo = ramp(t, cue(3) - 0.1, cue(3) + 0.9);
  const heat = ramp(t, wordOf(3, 'penangas') - 0.4, wordOf(3, 'penangas') + 1.6, EASE_IN_OUT);
  const T = mix(0, 98.2, heat) + mix(20, 0, 1 - heat) * 0; // °C
  const Rpt = 100 * (1 + 0.00392 * T);
  // grafik R–T
  const GX0 = 640;
  const GX1 = 1100;
  const GY0 = 850;
  const GY1 = 600;
  const gx = (tc: number) => GX0 + (tc / 120) * (GX1 - GX0);
  const gy = (r: number) => GY0 - ((r - 90) / 60) * (GY0 - GY1);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* kawat yang berubah bentuk */}
        <g opacity={wIn}>
          <defs>
            <linearGradient id="cuWire" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f2c08c" />
              <stop offset="50%" stopColor="#c07a45" />
              <stop offset="100%" stopColor="#6e3f1e" />
            </linearGradient>
          </defs>
          <rect x={WX - len / 2} y={WY - dia / 2} width={len} height={dia} rx={dia / 2} fill="url(#cuWire)" />
          <ellipse cx={WX + len / 2 - dia / 4} cy={WY} rx={dia / 4} ry={dia / 2} fill="#e8b07c" stroke="#7a4a26" strokeWidth={2} />
          <rect x={WX - len / 2 + dia / 2} y={WY - dia / 2 + 6} width={Math.max(0, len - dia)} height={Math.max(2, dia * 0.08)} rx={2} fill="#fff" opacity={0.35} />
          {/* elektron mengalir di dalamnya */}
          {Array.from({length: 22}, (_, k) => {
            const u = (((k / 22 - eDist / len) % 1) + 1) % 1;
            const x = WX - len / 2 + dia / 2 + u * Math.max(0, len - dia);
            const y = WY + dia * 0.28 * Math.sin(k * 2.3 + t);
            return <circle key={k} cx={x} cy={y} r={Math.min(6, dia * 0.09)} fill={C.pot} opacity={0.8 * Math.min(1, u * 8, (1 - u) * 8)} />;
          })}
          {/* ukuran */}
          <line x1={WX - len / 2} y1={WY + dia / 2 + 30} x2={WX + len / 2} y2={WY + dia / 2 + 30} stroke={C.ink} strokeWidth={2.5} />
          <Label x={WX} y={WY + dia / 2 + 60} size={26} color={C.ink} font="serif" italic>
            {`L = ${(10 * Lf).toFixed(0)} m`}
          </Label>
          <Label x={WX - len / 2 - 20} y={WY} size={26} color={C.ink} font="serif" italic anchor="end">
            {`A = ${Af.toFixed(1).replace('.', ',')} mm²`}
          </Label>
          {/* pembacaan R */}
          <g transform="translate(600 222)">
            <rect x={-150} y={-34} width={300} height={68} rx={18} fill="rgba(10,16,36,0.92)" stroke={C.press} strokeWidth={3} />
            <text x={0} y={2} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontSize={32} fill={C.press}>
              {`R = ${R.toFixed(2).replace('.', ',')} Ω`}
            </text>
          </g>
        </g>

        {/* keping hambat jenis */}
        <g opacity={chips}>
          <Label x={600} y={496} size={24} color={C.muted}>hambat jenis ρ (Ω·m) — sidik jari bahan</Label>
          {MATS.map((m, k) => (
            <g key={m.l} transform={`translate(${210 + k * 260} 556)`} opacity={ramp(t, wordOf(0, 'sidik') + k * 0.25, wordOf(0, 'sidik') + 0.5 + k * 0.25)}>
              <rect x={-112} y={-32} width={224} height={64} rx={16} fill="rgba(10,16,36,0.9)" stroke={m.c} strokeWidth={2.5} />
              <Label x={0} y={-10} size={22} color={m.c}>{m.l}</Label>
              <Label x={0} y={16} size={20} color={C.ink} font="mono">{m.v}</Label>
            </g>
          ))}
        </g>

        {/* termometer platina */}
        <g opacity={thermo}>
          {/* gelas penangas */}
          <path d="M190,640 L190,850 Q190,870 210,870 L470,870 Q490,870 490,850 L490,640" fill="none" stroke="#c8d3f0" strokeWidth={4} />
          <rect x={194} y={mix(700, 690, heat)} width={292} height={mix(166, 176, heat)} rx={6} fill={heat > 0 ? C.heat : C.pot} opacity={0} />
          <rect x={194} y={690} width={292} height={176} rx={6} fill={C.pot} opacity={0.3 * (1 - heat)} />
          <rect x={194} y={690} width={292} height={176} rx={6} fill={C.heat} opacity={0.3 * heat} />
          {Array.from({length: 6}, (_, k) => {
            const ph = (((t * 0.5 + k / 6) % 1) + 1) % 1;
            return <circle key={k} cx={230 + k * 45} cy={860 - 160 * ph} r={5} fill="#fff" opacity={heat * 0.6 * Math.sin(Math.PI * ph)} />;
          })}
          {/* probe platina */}
          <rect x={330} y={600} width={20} height={230} rx={8} fill="#cfd6e6" />
          <path d={`M340,770 ${Array.from({length: 8}, (_, k) => `l${k % 2 ? -14 : 14},8`).join(' ')}`} fill="none" stroke={C.gold} strokeWidth={3} />
          <path d="M340,600 C340,575 360,600 390,600" fill="none" stroke="#7f8bb8" strokeWidth={4} />
          <g transform="translate(400 600)">
            <rect x={-10} y={-30} width={150} height={60} rx={12} fill="rgba(10,16,36,0.92)" stroke={C.press} strokeWidth={2.5} />
            <text x={65} y={2} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontSize={24} fill={C.press}>
              {`${Rpt.toFixed(1).replace('.', ',')} Ω`}
            </text>
          </g>
          <Label x={340} y={900 - 10} size={22} color={C.muted} opacity={0}>.</Label>
          {/* grafik R–T */}
          <line x1={GX0} y1={GY0} x2={GX1 + 10} y2={GY0} stroke={C.faint} strokeWidth={2.5} />
          <line x1={GX0} y1={GY0} x2={GX0} y2={GY1 - 20} stroke={C.faint} strokeWidth={2.5} />
          <Label x={GX1} y={GY0 - 20} size={22} color={C.muted} anchor="end">T (°C)</Label>
          <Label x={GX0 + 10} y={GY1 - 22} size={22} color={C.muted} anchor="start">R (Ω)</Label>
          <line x1={gx(0)} y1={gy(100)} x2={gx(120)} y2={gy(100 * (1 + 0.00392 * 120))} stroke={C.gold} strokeWidth={4} />
          <line x1={gx(T)} y1={GY0} x2={gx(T)} y2={gy(Rpt)} stroke={C.gold} strokeWidth={2} strokeDasharray="5 5" />
          <circle cx={gx(T)} cy={gy(Rpt)} r={10} fill={C.gold} stroke="#0b1022" strokeWidth={3} />
          <Label x={gx(T)} y={GY0 + 28} size={22} color={C.gold} font="mono">{`${T.toFixed(0)} °C`}</Label>
        </g>
      </Stage>

      <Steps
        x={1490}
        y={240}
        t={t}
        op={1}
        accent={C.press}
        title="Hambat jenis"
        size={29}
        rows={[
          {at: wordOf(0, 'bahan'), label: 'kawat', node: <>R = ρ <Frac n="L" d="A" /></>},
          {at: wordOf(0, 'hambat', 1), label: 'ρ', node: <>hambat jenis bahan (Ω·m)</>},
        ]}
      />
      <Steps
        x={1490}
        y={640}
        t={t}
        op={slot(t, cue(1) - 0.1, cue(3) + 0.1) * ex}
        accent={C.gold}
        title="Contoh: kawat tembaga"
        size={28}
        rows={[
          {at: wordOf(1, 'sepuluh'), label: 'data', node: <>L = 10 m,&nbsp; ρ = 1,68 × {ten('−8')} Ω·m</>},
          {at: wordOf(1, 'luasnya'), label: 'satuan', node: <>A = 1 mm² = {ten('−6')} m²</>},
          {at: wordOf(1, 'Hambatannya'), label: 'hitung', node: <>R = <Frac n={<>(1,68 × {ten('−8')})(10)</>} d={ten('−6')} /> ≈ 0,17 Ω</>, hl: true},
          {at: wordOf(2, 'empat'), label: 'ditarik 2×', node: <>R′ = ρ <Frac n="2L" d="A/2" /> = 4R ≈ 0,67 Ω</>, hl: true},
        ]}
      />
      <Steps
        x={1490}
        y={640}
        t={t}
        op={ramp(t, cue(3) - 0.1, cue(3) + 0.6)}
        accent={C.heat}
        title="Termometer platina"
        size={28}
        rows={[
          {at: wordOf(3, 'suhu'), label: 'logam', node: <>R = R₀ (1 + α T)</>},
          {at: wordOf(3, 'seratus'), label: 'platina', node: <>R₀ = 100 Ω,&nbsp; α = 0,00392 /°C</>},
          {at: wordOf(3, 'penangas'), label: 'balik', node: <>T = <Frac n={<>R/R₀ − 1</>} d="α" /></>},
          {at: wordOf(3, 'sembilan'), label: 'hitung', node: <>T = <Frac n="1,385 − 1" d="0,00392" /> ≈ 98 °C</>, hl: true},
        ]}
      />
    </AbsoluteFill>
  );
};
