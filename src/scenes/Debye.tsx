import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp, rand} from '../anim';
import {Board, Ion, Steps} from '../components/elec';
import {Frac, Label, Sqrt, Stage} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// 12.11 Awan ion & perisai Debye. Larutan elektrolit: ion bergerak termal; di sekitar ion + ion − sedikit lebih
// sering dijumpai → awan bermuatan lawan (rata-rata waktu). V(r): 1/r vs terperisai e^(−r/λ_D)/r. I = ½Σcᵢzᵢ²,
// λ_D ≈ 0,304 nm/√I (air, 25 °C): NaCl 0,01 M → 3,0 nm; MgSO₄ 0,01 M (I = 0,04) → 1,5 nm; cairan tubuh I ≈ 0,15 →
// 0,79 nm: muatan pada protein hanya saling merasakan bila hampir bersentuhan. Skala gambar: 30 px per nm.

const BXC = 390;
const BYC = 500;
const BR = 300;
const PXN = 30; // px per nm

type Ion2 = {r: number; a: number; sgn: 1 | -1; ph: number; w: number};
const IONS: Ion2[] = Array.from({length: 46}, (_, k) => {
  const rr = rand(k * 3 + 1);
  return {r: 70 + 190 * Math.sqrt(rr), a: rand(k * 7 + 2) * Math.PI * 2, sgn: k % 2 ? 1 : -1, ph: rand(k * 11 + 5) * 6.28, w: 0.5 + rand(k * 13 + 3) * 0.7};
});

// graf V(r)
const GX0 = 770;
const GX1 = 1150;
const GY0 = 640;
const GH = 340;
const RMAX = 8; // nm
const gx = (r: number) => GX0 + (r / RMAX) * (GX1 - GX0);
// dinormalkan pada r = 1 nm agar beda kedua kurva jelas: 1/r vs e^(−(r−1)/λ)/r
const vPath = (lam: number | null) =>
  Array.from({length: 120}, (_, i) => {
    const r = 1 + ((RMAX - 1) * i) / 119;
    const f = (1 / r) * (lam ? Math.exp(-(r - 1) / lam) : 1);
    return `${i ? 'L' : 'M'}${gx(r).toFixed(1)},${(GY0 - GH * f).toFixed(1)}`;
  }).join(' ');

export const Debye: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  const box = ramp(t, -0.2, 1.0);
  const bias = ramp(t, wordOf(1, 'negatif') - 0.4, wordOf(1, 'awan') + 1.2, EASE_IN_OUT);
  const graph = ramp(t, cue(2) - 0.1, cue(2) + 0.8);
  const screened = ramp(t, wordOf(2, 'terpotong') - 0.3, wordOf(2, 'terpotong') + 1.0, EASE_IN_OUT);

  // panjang Debye saat ini (nm), berubah mulus: 3 → 1,5 → 0,79
  const toMg = ramp(t, wordOf(4, 'Magnesium') - 0.2, wordOf(4, 'rapat') + 0.6, EASE_IN_OUT);
  const toBody = ramp(t, cue(5) - 0.1, wordOf(5, 'tujuh') + 0.6, EASE_IN_OUT);
  const lam = mix(mix(3.0, 1.5, toMg), 0.79, toBody);
  const lamOn = ramp(t, wordOf(2, 'panjang') - 0.2, wordOf(2, 'panjang') + 0.6);
  const c3 = ramp(t, wordOf(4, 'tiga') - 0.2, wordOf(4, 'tiga') + 0.6);
  const c15 = ramp(t, wordOf(4, 'satu', 2) - 0.2, wordOf(4, 'satu', 2) + 0.6);
  const prot = ramp(t, wordOf(5, 'protein') - 0.4, wordOf(5, 'protein') + 1.0, EASE_IN_OUT);

  const lamPx = lam * PXN;

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* larutan */}
        <g opacity={box}>
          <defs>
            <radialGradient id="debyeCloud">
              <stop offset="0%" stopColor={C.pot} stopOpacity="0.55" />
              <stop offset="55%" stopColor={C.pot} stopOpacity="0.22" />
              <stop offset="100%" stopColor={C.pot} stopOpacity="0" />
            </radialGradient>
            <clipPath id="debyeBox">
              <circle cx={BXC} cy={BYC} r={BR} />
            </clipPath>
          </defs>
          <circle cx={BXC} cy={BYC} r={BR} fill="rgba(58,168,255,0.06)" stroke={C.faint} strokeWidth={3} />
          {/* awan rata-rata waktu (ukurannya mengikuti λ_D) */}
          <circle cx={BXC} cy={BYC} r={22 + lamPx * 2.2} fill="url(#debyeCloud)" opacity={bias * (1 - 0.5 * prot)} />
          <g clipPath="url(#debyeBox)">
            {IONS.map((n, k) => {
              // gerak termal: jumlah sinus (halus, tanpa lompatan)
              const wx = 22 * Math.sin(t * n.w + n.ph) + 10 * Math.sin(t * n.w * 2.3 + n.ph * 1.7);
              const wy = 22 * Math.cos(t * n.w * 0.9 + n.ph * 1.3) + 10 * Math.sin(t * n.w * 1.9 + n.ph);
              const a = n.a + 0.05 * t * (k % 3 ? 1 : -1);
              let x = n.r * Math.cos(a) + wx;
              let y = n.r * Math.sin(a) + wy;
              const rr = Math.hypot(x, y) || 1;
              // bias: ion lawan (−) sedikit lebih dekat, ion sejenis (+) sedikit menjauh; makin kuat dekat pusat
              const w = Math.exp(-rr / (40 + lamPx * 1.6));
              const k2 = n.sgn < 0 ? 1 - 0.45 * bias * w : 1 + 0.35 * bias * w;
              const k3 = Math.max(k2, mix(52, 104, prot) / rr); // tidak menembus ion pusat / protein
              x *= k3;
              y *= k3;
              return <Ion key={k} x={BXC + x} y={BYC + y} r={10} label={n.sgn > 0 ? '+' : '−'} color={n.sgn > 0 ? C.heat : C.pot} t={t} />;
            })}
          </g>
          {/* ion pusat → protein (baris 5) */}
          <g opacity={1 - prot}>
            <Ion x={BXC} y={BYC} r={24} label="+" color={C.heat} t={t} />
          </g>
          <g opacity={prot}>
            <path
              d={`M${BXC - 70},${BYC - 10} C${BXC - 80},${BYC - 60} ${BXC - 20},${BYC - 80} ${BXC + 20},${BYC - 62} C${BXC + 70},${BYC - 50} ${BXC + 80},${BYC + 10} ${BXC + 55},${BYC + 45} C${BXC + 30},${BYC + 80} ${BXC - 40},${BYC + 75} ${BXC - 60},${BYC + 40} Z`}
              fill="#e8a76a"
              opacity={0.9}
              stroke="#ffd2a1"
              strokeWidth={3}
            />
            {[
              [-58, -42, 1],
              [10, -66, -1],
              [62, -18, 1],
              [48, 50, -1],
              [-30, 66, 1],
              [-74, 22, -1],
            ].map(([dx, dy, sg], k) => (
              <g key={k}>
                <circle cx={BXC + dx} cy={BYC + dy} r={lamPx} fill="none" stroke={C.press} strokeWidth={2} strokeDasharray="4 4" opacity={0.8} />
                <circle cx={BXC + dx} cy={BYC + dy} r={9} fill={sg > 0 ? C.heat : C.pot} stroke="#0b1022" strokeWidth={2} />
              </g>
            ))}
            <Label x={BXC} y={BYC + 4} size={24} color="#3a2410" font="head" weight={700}>protein</Label>
          </g>
          {/* lingkaran panjang Debye */}
          <circle cx={BXC} cy={BYC} r={lamPx} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="10 7" opacity={lamOn * (1 - prot)} />
          <g opacity={c3 * (1 - toBody)}>
            <circle cx={BXC} cy={BYC} r={3 * PXN} fill="none" stroke={C.cyan} strokeWidth={2.5} strokeDasharray="6 6" opacity={0.75} />
          </g>
          <Label x={BXC} y={BYC - BR - 26} size={26} color={C.muted} opacity={box}>
            larutan elektrolit (ion bergerak termal)
          </Label>
          {/* skala */}
          <g opacity={lamOn}>
            <line x1={BXC - BR + 20} y1={BYC + BR + 30} x2={BXC - BR + 20 + 3 * PXN} y2={BYC + BR + 30} stroke={C.ink} strokeWidth={3} />
            <Label x={BXC - BR + 20 + 1.5 * PXN} y={BYC + BR + 56} size={22} color={C.muted} font="mono">3 nm</Label>
          </g>
        </g>

        {/* graf V(r) */}
        <g opacity={graph}>
          <line x1={GX0} y1={GY0} x2={GX1 + 20} y2={GY0} stroke={C.faint} strokeWidth={2.5} />
          <line x1={GX0} y1={GY0} x2={GX0} y2={GY0 - GH - 30} stroke={C.faint} strokeWidth={2.5} />
          <Label x={GX1} y={GY0 + 32} size={24} color={C.muted}>r (nm)</Label>
          <Label x={GX0 + 12} y={GY0 - GH - 22} size={24} color={C.muted} anchor="start">potensial V</Label>
          {[2, 4, 6, 8].map((r) => (
            <Label key={r} x={gx(r)} y={GY0 + 32} size={20} color={C.muted} font="mono" opacity={r === 8 ? 0 : 1}>{String(r)}</Label>
          ))}
          <path d={vPath(null)} fill="none" stroke={C.muted} strokeWidth={3} strokeDasharray="9 7" />
          <line x1={gx(3.6)} y1={GY0 - 205} x2={gx(4.4)} y2={GY0 - 205} stroke={C.muted} strokeWidth={3} strokeDasharray="9 7" />
          <Label x={gx(4.6)} y={GY0 - 205} size={22} color={C.muted} anchor="start">1/r biasa</Label>
          <path d={vPath(lam)} fill="none" stroke={C.cyan} strokeWidth={4.5} opacity={screened} />
          <g opacity={screened * lamOn}>
            <line x1={gx(lam)} y1={GY0} x2={gx(lam)} y2={GY0 - GH * 0.9} stroke={C.gold} strokeWidth={2.5} strokeDasharray="6 6" />
            <text x={gx(lam) + 8} y={GY0 - GH * 0.84} fontFamily={FONT.serif} fontStyle="italic" fontSize={26} fill={C.gold}>
              λ<tspan baselineShift="sub" fontSize={17}>D</tspan>
            </text>
          </g>
          <g opacity={screened}>
            <line x1={gx(3.6)} y1={GY0 - 168} x2={gx(4.4)} y2={GY0 - 168} stroke={C.cyan} strokeWidth={4.5} />
            <Label x={gx(4.6)} y={GY0 - 168} size={22} color={C.cyan} anchor="start">terperisai</Label>
          </g>
        </g>
        {/* keterangan λ */}
        <g opacity={c3}>
          <Label x={960} y={720} size={26} color={C.cyan} font="mono" opacity={1 - toBody}>NaCl 0,01 M: 3,0 nm</Label>
          <Label x={960} y={760} size={26} color={C.gold} font="mono" opacity={c15 * (1 - toBody)}>MgSO₄ 0,01 M: 1,5 nm</Label>
          <Label x={960} y={740} size={26} color={C.press} font="mono" opacity={toBody}>cairan tubuh: 0,79 nm</Label>
        </g>
      </Stage>

      <Board
        t={t}
        op={1}
        y={262}
        title="Pengaruh ion-ion lain"
        accent={C.cyan}
        items={[
          {at: wordOf(0, 'ion-ion'), node: <>pelarut melemahkan; ion lain memperisai</>, color: C.cyan},
          {at: wordOf(1, 'awan'), node: <>tiap ion dikelilingi awan bermuatan lawan</>, color: C.pot},
          {at: wordOf(2, 'netral'), node: <>dari jauh: ion + awan tampak netral</>, color: C.ink},
          {at: wordOf(2, 'panjang'), node: <>potensial terpotong di luar λ<sub>D</sub></>, color: C.gold},
        ]}
      />
      <Steps
        x={1490}
        y={680}
        t={t}
        op={ramp(t, cue(3) - 0.1, cue(3) + 0.5)}
        accent={C.gold}
        title="Panjang Debye (air, 25 °C)"
        size={26}
        rows={[
          {at: wordOf(3, 'kekuatan'), label: 'kekuatan ion', node: <>I = ½ Σ c<sub>i</sub> z<sub>i</sub>²</>},
          {at: wordOf(3, 'empat'), label: 'rumus', node: <>λ<sub>D</sub> ≈ <Frac n="0,304 nm" d={<Sqrt>I</Sqrt>} /></>},
          {at: wordOf(4, 'tiga'), label: 'NaCl 0,01 M', node: <>I = 0,01 → λ<sub>D</sub> ≈ 3,0 nm</>},
          {at: wordOf(4, 'satu', 2), label: 'MgSO₄ 0,01 M', node: <>I = 0,04 → λ<sub>D</sub> ≈ 1,5 nm</>},
          {at: wordOf(5, 'tujuh'), label: 'cairan tubuh', node: <>I ≈ 0,15 → λ<sub>D</sub> ≈ 0,79 nm</>, hl: true},
        ]}
      />
    </AbsoluteFill>
  );
};
