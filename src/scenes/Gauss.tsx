import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {Board, Charge as Pt, Head, Steps, slot} from '../components/elec';
import {Frac, Label, Stage, Sup} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// 12.5 Hukum Gauss: Φ = Q/ε₀ untuk permukaan apa pun (bola mengembang: luas ∝ r², E ∝ 1/r², jumlah garis tetap 24,
// lalu berubah bentuk); kulit bola (R = 10 cm, 50 nC): E = 0 di dalam, 1,1 × 10⁴ N/C di 20 cm, grafik E(r);
// inti emas; kawat (tabung) E ∝ 1/r; bidang luas E = σ/2ε₀ tak bergantung jarak; dua bidang → medan seragam.

const ten = (e: number | string) => (
  <>
    10<Sup>{e}</Sup>
  </>
);
const CX = 560;
const CY = 480;

const blob = (r: number, morph: number, t: number) =>
  Array.from({length: 73}, (_, i) => {
    const a = (i / 72) * Math.PI * 2;
    const rr = r * (1 + morph * (0.22 * Math.sin(3 * a + 0.4) + 0.12 * Math.cos(5 * a + t * 0.3)));
    return `${i ? 'L' : 'M'}${(CX + rr * Math.cos(a)).toFixed(1)},${(CY + rr * Math.sin(a)).toFixed(1)}`;
  }).join(' ') + 'Z';

export const Gauss: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const sA = slot(t, -0.2, cue(3) + 0.1);
  const sB = slot(t, cue(3) - 0.1, cue(6) + 0.1);
  const sC = slot(t, cue(6) - 0.1, cue(7) + 0.1);
  const sD = slot(t, cue(7) - 0.1, cue(8) + 0.1);
  const sE = ramp(t, cue(8) - 0.1, cue(8) + 0.6);

  // A: bola Gauss mengembang lalu berubah bentuk; 24 garis radial tetap
  const grow = 0.5 - 0.5 * Math.cos(Math.max(0, t - cue(1)) * 0.8);
  const rA = mix(110, 300, grow);
  const morph = ramp(t, wordOf(2, 'bentuk') - 0.3, wordOf(2, 'bentuk') + 1.2, EASE_IN_OUT);

  // B: kulit bola + bola Gauss dalam/luar
  const R = 150; // 10 cm → 15 px/cm
  const gIn = ramp(t, cue(4) - 0.2, cue(4) + 0.5) * (1 - ramp(t, cue(5) - 0.4, cue(5) + 0.1));
  const gOut = ramp(t, cue(5) - 0.2, cue(5) + 0.6);

  // D: kawat & tabung; E: bidang
  const two = ramp(t, cue(9) - 0.2, cue(9) + 0.9, EASE_IN_OUT);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* A */}
        <g opacity={sA}>
          {Array.from({length: 24}, (_, k) => {
            const a = (k / 24) * Math.PI * 2;
            const ph = (((t * 0.3 + k * 0.071) % 1) + 1) % 1;
            return (
              <g key={k}>
                <line x1={CX + 34 * Math.cos(a)} y1={CY + 34 * Math.sin(a)} x2={CX + 420 * Math.cos(a)} y2={CY + 420 * Math.sin(a)} stroke={C.force} strokeOpacity={0.5} strokeWidth={2.4} />
                <circle cx={CX + (34 + 380 * ph) * Math.cos(a)} cy={CY + (34 + 380 * ph) * Math.sin(a)} r={3.5} fill="#fff" opacity={0.7 * Math.min(1, ph * 6) * (1 - ph)} />
                <circle cx={CX + rA * (1 + morph * (0.22 * Math.sin(3 * a + 0.4) + 0.12 * Math.cos(5 * a + t * 0.3))) * Math.cos(a)} cy={CY + rA * (1 + morph * (0.22 * Math.sin(3 * a + 0.4) + 0.12 * Math.cos(5 * a + t * 0.3))) * Math.sin(a)} r={6} fill={C.gold} opacity={ramp(t, cue(1), cue(1) + 0.5)} />
              </g>
            );
          })}
          <path d={blob(rA, morph, t)} fill="rgba(79,214,255,0.07)" stroke={C.cyan} strokeWidth={3} strokeDasharray="8 6" opacity={ramp(t, cue(0), cue(0) + 0.6)} />
          <Pt x={CX} y={CY} r={30} sign={1} t={t} />
          <Label x={CX} y={CY + 360} size={30} color={C.gold} font="mono" opacity={ramp(t, cue(1), cue(1) + 0.5)}>
            garis menembus: 24 (tetap)
          </Label>
          <g opacity={ramp(t, wordOf(1, 'Luas'), wordOf(1, 'Luas') + 0.5) * (1 - morph)}>
            <Label x={CX + 330} y={CY - 300} size={26} color={C.cyan} font="mono" anchor="start">
              {`luas ∝ r² : ${((rA / 110) ** 2).toFixed(1).replace('.', ',')}×`}
            </Label>
            <Label x={CX + 330} y={CY - 260} size={26} color={C.force} font="mono" anchor="start">
              {`E ∝ 1/r² : ${((110 / rA) ** 2).toFixed(2).replace('.', ',')}×`}
            </Label>
          </g>
        </g>

        {/* B: kulit bola */}
        <g opacity={sB}>
          <circle cx={CX} cy={CY} r={R} fill="none" stroke={C.heat} strokeWidth={6} opacity={0.8} />
          {Array.from({length: 16}, (_, k) => {
            const a = (k / 16) * Math.PI * 2 + t * 0.1;
            return <Pt key={k} x={CX + R * Math.cos(a)} y={CY + R * Math.sin(a)} r={9} sign={1} t={t} glow={false} />;
          })}
          {/* bola Gauss dalam (5 cm) */}
          <g opacity={gIn}>
            <circle cx={CX} cy={CY} r={75} fill="rgba(79,214,255,0.08)" stroke={C.cyan} strokeWidth={3} strokeDasharray="7 6" />
            <Label x={CX} y={CY} size={28} color={C.cyan} font="mono">
              E = 0
            </Label>
          </g>
          {/* bola Gauss luar (20 cm) + panah medan */}
          <g opacity={gOut}>
            <circle cx={CX} cy={CY} r={300} fill="none" stroke={C.cyan} strokeWidth={3} strokeDasharray="7 6" />
            {Array.from({length: 12}, (_, k) => {
              const a = (k / 12) * Math.PI * 2;
              return (
                <g key={k}>
                  <line x1={CX + 300 * Math.cos(a)} y1={CY + 300 * Math.sin(a)} x2={CX + 360 * Math.cos(a)} y2={CY + 360 * Math.sin(a)} stroke={C.force} strokeWidth={4} />
                  <Head x={CX + 366 * Math.cos(a)} y={CY + 366 * Math.sin(a)} ang={(a * 180) / Math.PI} color={C.force} s={9} />
                </g>
              );
            })}
          </g>
          {/* grafik E(r) */}
          <g transform="translate(1250 840)" opacity={ramp(t, cue(4), cue(4) + 0.6)}>
            <line x1={0} y1={0} x2={520} y2={0} stroke={C.faint} strokeWidth={2} />
            <line x1={0} y1={0} x2={0} y2={-260} stroke={C.faint} strokeWidth={2} />
            <line x1={0} y1={-2} x2={130} y2={-2} stroke={C.force} strokeWidth={4} />
            <path d={Array.from({length: 40}, (_, i) => {
              const r = 130 + (390 * i) / 39;
              return `${i ? 'L' : 'M'}${r.toFixed(1)},${(-240 * (130 / r) ** 2).toFixed(1)}`;
            }).join(' ')} fill="none" stroke={C.force} strokeWidth={4} opacity={gOut} />
            <line x1={130} y1={0} x2={130} y2={-250} stroke={C.heat} strokeWidth={2} strokeDasharray="4 5" />
            <Label x={130} y={26} size={22} color={C.heat} font="mono">
              R
            </Label>
            <Label x={500} y={26} size={22} color={C.muted} font="mono">
              r
            </Label>
            <Label x={30} y={-240} size={22} color={C.force} font="mono" anchor="start">
              E(r)
            </Label>
          </g>
        </g>

        {/* C: inti emas */}
        <g opacity={sC}>
          <circle cx={CX} cy={CY} r={200} fill="#c8962e" opacity={0.25} />
          {Array.from({length: 60}, (_, k) => {
            const a = k * 2.399;
            const rr = 180 * Math.sqrt((k + 0.5) / 60);
            return <circle key={k} cx={CX + rr * Math.cos(a) + 3 * Math.sin(t * 3 + k)} cy={CY + rr * Math.sin(a)} r={16} fill={k % 2 ? C.heat : '#9aa4c4'} opacity={0.85} />;
          })}
          {Array.from({length: 16}, (_, k) => {
            const a = (k / 16) * Math.PI * 2;
            return (
              <g key={k}>
                <line x1={CX + 215 * Math.cos(a)} y1={CY + 215 * Math.sin(a)} x2={CX + 330 * Math.cos(a)} y2={CY + 330 * Math.sin(a)} stroke={C.force} strokeWidth={6} />
                <Head x={CX + 338 * Math.cos(a)} y={CY + 338 * Math.sin(a)} ang={(a * 180) / Math.PI} color={C.force} s={12} />
              </g>
            );
          })}
          <Label x={CX} y={CY + 390} size={28} color={C.gold} font="mono">
            ≈ 2 × 10²¹ N/C di permukaan inti emas
          </Label>
        </g>

        {/* D: kawat & tabung */}
        <g opacity={sD}>
          <line x1={CX} y1={160} x2={CX} y2={820} stroke={C.heat} strokeWidth={10} />
          <ellipse cx={CX} cy={340} rx={170} ry={40} fill="none" stroke={C.cyan} strokeWidth={3} strokeDasharray="7 6" />
          <ellipse cx={CX} cy={640} rx={170} ry={40} fill="none" stroke={C.cyan} strokeWidth={3} strokeDasharray="7 6" />
          <line x1={CX - 170} y1={340} x2={CX - 170} y2={640} stroke={C.cyan} strokeWidth={3} strokeDasharray="7 6" />
          <line x1={CX + 170} y1={340} x2={CX + 170} y2={640} stroke={C.cyan} strokeWidth={3} strokeDasharray="7 6" />
          {[380, 490, 600].map((y) =>
            [-1, 1].map((sd) => (
              <g key={`${y}${sd}`}>
                <line x1={CX + sd * 20} y1={y} x2={CX + sd * 250} y2={y} stroke={C.force} strokeWidth={4} />
                <Head x={CX + sd * 256} y={y} ang={sd > 0 ? 0 : 180} color={C.force} s={10} />
              </g>
            )),
          )}
          <Label x={CX} y={860} size={28} color={C.force} font="mono">
            E ∝ 1/r
          </Label>
        </g>

        {/* E: bidang luas, lalu dua bidang */}
        <g opacity={sE}>
          <rect x={mix(CX - 10, CX - 210, two)} y={170} width={20} height={640} rx={6} fill={C.heat} opacity={0.85} />
          <g opacity={two}>
            <rect x={CX + 190} y={170} width={20} height={640} rx={6} fill={C.pot} opacity={0.85} />
          </g>
          {[260, 400, 540, 680].map((y) => {
            const px = mix(CX, CX - 200, two);
            return (
              <g key={y}>
                {/* satu bidang: panah sama panjang di dekat & jauh */}
                <g opacity={1 - two}>
                  {[70, 300].map((d) =>
                    [-1, 1].map((sd) => (
                      <g key={`${d}${sd}`}>
                        <line x1={px + sd * d} y1={y} x2={px + sd * (d + 80)} y2={y} stroke={C.force} strokeWidth={4} />
                        <Head x={px + sd * (d + 86)} y={y} ang={sd > 0 ? 0 : 180} color={C.force} s={9} />
                      </g>
                    )),
                  )}
                </g>
                {/* dua bidang: di antara dobel, di luar nol */}
                <g opacity={two}>
                  <line x1={CX - 120} y1={y} x2={CX + 100} y2={y} stroke={C.force} strokeWidth={6} />
                  <Head x={CX + 108} y={y} ang={0} color={C.force} s={12} />
                </g>
              </g>
            );
          })}
          <Label x={CX} y={860} size={28} color={C.force} font="mono" opacity={1 - two}>
            E = σ / 2ε₀ di mana pun
          </Label>
          <Label x={CX} y={860} size={28} color={C.force} font="mono" opacity={two}>
            di antara: σ/ε₀ · di luar: 0
          </Label>
        </g>
      </Stage>

      <Board
        t={t}
        op={sA}
        title="Hukum Gauss"
        accent={C.cyan}
        items={[
          {at: wordOf(0, 'apa'), node: <>Φ = Q<sub>dalam</sub> / ε₀, permukaan apa pun</>, color: C.cyan},
          {at: wordOf(1, 'Luas'), node: <>luas bola ∝ r², E ∝ 1/r²</>, color: C.force},
          {at: wordOf(2, 'tetap'), node: <>E · 4πr² = kQ/r² · 4πr² = Q/ε₀</>, color: C.gold},
          {at: wordOf(2, 'bentuk'), node: <>jumlah garis tak bergantung bentuk</>, color: C.cyan},
        ]}
      />
      <Steps
        x={1500}
        y={380}
        t={t}
        op={sB}
        accent={C.heat}
        title="Kulit bola: R = 10 cm, 50 nC"
        size={30}
        rows={[
          {at: cue(4) + 0.3, node: <>r = 5 cm: Q<sub>dalam</sub> = 0 ⇒ E = 0</>},
          {at: cue(5) + 0.3, node: <>r = 20 cm: E = <Frac n={<>k (50 × {ten('−9')})</>} d="(0,20)²" /></>},
          {at: wordOf(5, 'sebelas'), node: <>E ≈ 1,1 × {ten(4)} N/C</>, hl: true},
        ]}
      />
      <Steps
        x={1500}
        y={480}
        t={t}
        op={sC}
        accent={C.gold}
        title="Inti emas"
        size={32}
        rows={[
          {at: cue(6) + 0.3, label: 'jari-jari inti', node: <>R ≈ 7 fm</>},
          {at: cue(6) + 0.9, label: 'medan di tepi', node: <>E = <Frac n="k (79e)" d="R²" /></>},
          {at: wordOf(6, 'dua'), node: <>E ≈ 2,3 × {ten(21)} N/C</>, hl: true},
        ]}
      />
      <Board
        t={t}
        op={ramp(t, cue(7) - 0.1, cue(7) + 0.6)}
        title="Simetri menentukan bentuk"
        accent={C.force}
        items={[
          {at: cue(7) + 0.4, node: <>kawat panjang (tabung): E ∝ 1/r</>, color: C.force},
          {at: wordOf(8, 'sigma'), node: <>bidang luas: E = σ/2ε₀, tetap</>, color: C.heat},
          {at: wordOf(9, 'antara'), node: <>dua bidang ±: σ/ε₀ di antara, 0 di luar</>, color: C.gold},
        ]}
      />
    </AbsoluteFill>
  );
};
