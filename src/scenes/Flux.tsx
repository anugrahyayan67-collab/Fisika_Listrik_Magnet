import React from 'react';
import {AbsoluteFill, interpolateColors} from 'remotion';
import {EASE_IN_OUT, ramp} from '../anim';
import {Board, Charge as Pt, FieldLines, Head, Steps, fieldLines, slot} from '../components/elec';
import {Label, Stage} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// 12.5 Fluks: bingkai (tampak samping) dalam medan seragam mendatar — garis yang menembus ∝ cos θ (θ antara E dan normal);
// analogi hujan; Contoh 12.21 (500 N/C × 0,20 m² × cos 60° = 50 N·m²/C); permukaan tertutup: normal ke luar,
// keluar = +, masuk = −; muatan di luar → fluks bersih nol (garis dihitung).

const CX = 600;
const CY = 480;
const NL = 15;
const GAP = 40;

export const Flux: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const sA = slot(t, -0.2, cue(4) + 0.1);
  const sB = ramp(t, cue(4) - 0.1, cue(4) + 0.6);

  // sudut normal bingkai terhadap E: berayun 0 → 90°, lalu dikunci 60° untuk contoh
  const swing = 0.5 - 0.5 * Math.cos(Math.max(0, t - cue(1)) * 0.9);
  const lock = ramp(t, cue(3) - 0.4, cue(3) + 0.6, EASE_IN_OUT);
  const thDeg = (1 - lock) * (swing * 90) * ramp(t, cue(1), cue(1) + 0.5) + lock * 60;
  const th = (thDeg * Math.PI) / 180;
  const H = 470;
  // bingkai tampak samping: ruas tegak lurus normal; normal membentuk θ dengan sumbu x
  const fx = (H / 2) * Math.sin(th);
  const fy = (H / 2) * Math.cos(th);
  const ys = Array.from({length: NL}, (_, k) => CY + (k - (NL - 1) / 2) * GAP);
  const hits = (y: number) => Math.abs(y - CY) <= fy + 1;
  const count = ys.filter(hits).length;
  const rain = ramp(t, cue(1) - 0.2, cue(1) + 0.4) * (1 - ramp(t, cue(2) - 0.3, cue(2) + 0.3));

  // B: permukaan tertutup
  const insideQ = 1 - ramp(t, cue(5) - 0.3, cue(5) + 0.8, EASE_IN_OUT);
  const qx = 460 + (1 - insideQ) * -260;
  const linesB = fieldLines([{p: [qx, CY], q: 1}], 0, 16, {box: [40, 1180, 140, 880]});
  const R = 210;
  const BX = 520;

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <g opacity={sA}>
          {ys.map((y, k) => {
            const hit = Math.min(1, Math.max(0, (fy + 12 - Math.abs(y - CY)) / 24)); // lunak: tanpa ganti warna mendadak
            const ph = (((t * 0.4 + k * 0.11) % 1) + 1) % 1;
            return (
              <g key={k}>
                <line x1={90} y1={y} x2={1130} y2={y} stroke={interpolateColors(hit, [0, 1], [C.faint, C.force])} strokeOpacity={0.6 + 0.25 * hit} strokeWidth={2 + hit} />
                <Head x={1130} y={y} ang={0} color={interpolateColors(hit, [0, 1], [C.faint, C.force])} s={9} />
                <circle cx={90 + 1040 * ph} cy={y} r={3 + 1.5 * hit} fill="#fff" opacity={(0.35 + 0.5 * hit) * Math.min(1, ph * 6) * (1 - ph)} />
              </g>
            );
          })}
          {/* bingkai + normal */}
          <line x1={CX - fx} y1={CY - fy} x2={CX + fx} y2={CY + fy} stroke={C.cyan} strokeWidth={10} strokeLinecap="round" />
          <line x1={CX} y1={CY} x2={CX + 150 * Math.cos(th)} y2={CY - 150 * Math.sin(th)} stroke={C.gold} strokeWidth={5} />
          <Head x={CX + 156 * Math.cos(th)} y={CY - 156 * Math.sin(th)} ang={-thDeg} color={C.gold} s={13} />
          <Label x={CX + 190 * Math.cos(th)} y={CY - 190 * Math.sin(th) - 10} size={26} color={C.gold} font="serif" italic>
            n̂
          </Label>
          <path d={`M ${CX + 90} ${CY} A 90 90 0 0 0 ${CX + 90 * Math.cos(th)} ${CY - 90 * Math.sin(th)}`} fill="none" stroke={C.gold} strokeWidth={3} opacity={ramp(t, cue(2), cue(2) + 0.5)} />
          <Label x={CX + 120} y={CY - 40} size={26} color={C.gold} font="serif" italic opacity={ramp(t, cue(2), cue(2) + 0.5)}>
            θ
          </Label>
          <Label x={CX} y={CY + 250} size={30} color={C.force} font="mono">
            {`garis menembus: ${count} · θ = ${Math.round(thDeg)}°`}
          </Label>
          {/* hujan */}
          <g opacity={rain}>
            {Array.from({length: 26}, (_, k) => {
              const ph = (((t * 0.8 + k * 0.077) % 1) + 1) % 1;
              const x = 140 + ((k * 97) % 980);
              return <line key={k} x1={x} y1={150 + ph * 700} x2={x - 6} y2={150 + ph * 700 + 26} stroke={C.water} strokeWidth={3} opacity={0.6 * Math.min(1, ph * 6) * (1 - ph)} />;
            })}
          </g>
        </g>

        <g opacity={sB}>
          <FieldLines lines={linesB} p={ramp(t, cue(4), cue(4) + 1.2)} t={t} op={0.75} />
          <circle cx={BX} cy={CY} r={R} fill="rgba(79,214,255,0.06)" stroke={C.cyan} strokeWidth={3} />
          {Array.from({length: 12}, (_, k) => {
            const a = (k / 12) * Math.PI * 2 + 0.13;
            return (
              <g key={k} opacity={ramp(t, wordOf(4, 'luar') - 0.2, wordOf(4, 'luar') + 0.5)}>
                <line x1={BX + R * Math.cos(a)} y1={CY + R * Math.sin(a)} x2={BX + (R + 50) * Math.cos(a)} y2={CY + (R + 50) * Math.sin(a)} stroke={C.gold} strokeWidth={3} />
                <Head x={BX + (R + 54) * Math.cos(a)} y={CY + (R + 54) * Math.sin(a)} ang={(a * 180) / Math.PI} color={C.gold} s={8} />
              </g>
            );
          })}
          <Pt x={qx} y={CY} r={30} sign={1} t={t} />
          <Label x={BX} y={CY + R + 90} size={28} color={C.ink} font="mono" opacity={insideQ}>
            garis keluar (+) lebih banyak: Φ ≠ 0
          </Label>
          <Label x={BX} y={CY + R + 90} size={28} color={C.gold} font="mono" opacity={1 - insideQ}>
            masuk = keluar: Φ bersih = 0
          </Label>
        </g>
      </Stage>

      <Board
        t={t}
        op={slot(t, 0.3, cue(3) - 0.1)}
        title="Catatan: fluks listrik"
        accent={C.cyan}
        items={[
          {at: wordOf(0, 'fluks'), node: <>fluks = banyaknya garis menembus permukaan</>, color: C.cyan},
          {at: wordOf(1, 'hujan'), node: <>hadap medan: maksimum; sejajar: nol</>, color: C.water},
          {at: wordOf(2, 'kosinus'), node: <>Φ = E A cos θ</>, color: C.force},
          {at: wordOf(2, 'normal'), node: <>θ: antara E dan garis normal</>, color: C.gold},
        ]}
      />
      <Steps
        x={1490}
        y={480}
        t={t}
        op={slot(t, cue(3) - 0.1, cue(4) + 0.1)}
        accent={C.force}
        title="Contoh: fluks bingkai"
        size={32}
        rows={[
          {at: cue(3) + 0.3, node: <>E = 500 N/C, A = 0,20 m², θ = 60°</>},
          {at: wordOf(3, 'kali'), node: <>Φ = (500)(0,20)(cos 60°)</>},
          {at: wordOf(3, 'puluh', 1), node: <>Φ = 50 N·m²/C</>, hl: true},
        ]}
      />
      <Board
        t={t}
        op={sB}
        title="Permukaan tertutup"
        accent={C.gold}
        items={[
          {at: wordOf(4, 'luar'), node: <>normal selalu ke luar</>, color: C.gold},
          {at: wordOf(4, 'positif'), node: <>garis keluar: fluks +</>, color: C.heat},
          {at: wordOf(4, 'negatif'), node: <>garis masuk: fluks −</>, color: C.pot},
          {at: wordOf(5, 'nol'), node: <>muatan di luar: Φ bersih = 0</>, color: C.ink},
        ]}
      />
    </AbsoluteFill>
  );
};
