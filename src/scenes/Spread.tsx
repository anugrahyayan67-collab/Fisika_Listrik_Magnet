import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {Board, Head} from '../components/elec';
import {Label, Stage} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// 12.10 Medan dari muatan tersebar: cincin (perspektif) dipotong menjadi dq; dE tiap bagian ke titik P di sumbu;
// komponen tegak lurus saling meniadakan, komponen sumbu menjumlah; grafik E(z) ∝ z/(z²+R²)^{3/2} (nol di pusat,
// puncak di R/√2); cakram = cincin sepusat → mendekati σ/2ε₀.

const RX = 150;
const RY = 250;
const RCX = 330;
const RCY = 470;
const N = 16;

export const Spread: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const sDisk = ramp(t, cue(4) - 0.1, cue(4) + 0.8);

  const cut = ramp(t, cue(0) + 0.6, cue(0) + 2.2);
  // titik P bergerak sepanjang sumbu pada baris 3 (menunjukkan puncak)
  const zMove = ramp(t, cue(3) + 0.2, cue(3) + 4, EASE_IN_OUT);
  const zpx = 420 + 300 * Math.sin(Math.PI * 2 * zMove); // 420 → 720 → 420 → 120 → 420, tanpa lompatan
  const PX = RCX + zpx;
  const PY = RCY;
  const dE = ramp(t, cue(1) - 0.2, cue(1) + 0.8);
  const pair = ramp(t, cue(2) - 0.2, cue(2) + 0.8);
  const Rpx = RY;
  const Emag = (z: number) => (z * Rpx * Rpx) / Math.pow(z * z + Rpx * Rpx, 1.5); // maks di z = R/√2
  const Emax = Emag(Rpx / Math.SQRT2);

  // cakram: cincin bertambah
  const nRings = Math.round(mix(1, 10, ramp(t, cue(4) + 0.3, cue(4) + 3)));

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* sumbu */}
        <line x1={RCX - 160} y1={RCY} x2={1150} y2={RCY} stroke={C.faint} strokeWidth={2} strokeDasharray="6 8" />
        <Label x={1140} y={RCY + 30} size={24} color={C.muted} font="serif" italic>
          z
        </Label>
        {/* cincin / cakram */}
        <g opacity={1 - sDisk}>
          {Array.from({length: N}, (_, k) => {
            const a = (k / N) * Math.PI * 2 + t * 0.15;
            const x = RCX + RX * Math.cos(a) * 0.35;
            const y = RCY + RY * Math.sin(a);
            const sep = cut * 4;
            return <circle key={k} cx={x + sep * Math.cos(a)} cy={y + sep * Math.sin(a)} r={11} fill={C.heat} stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />;
          })}
          <ellipse cx={RCX} cy={RCY} rx={RX * 0.35} ry={RY} fill="none" stroke={C.heat} strokeWidth={3} strokeOpacity={0.4 + 0.6 * (1 - cut)} />
          <Label x={RCX} y={RCY - RY - 34} size={26} color={C.heat} font="serif" italic opacity={cut}>
            dq
          </Label>
        </g>
        <g opacity={sDisk}>
          {Array.from({length: nRings}, (_, k) => {
            const f = (k + 1) / 10;
            return <ellipse key={k} cx={RCX} cy={RCY} rx={RX * 0.35 * f * 1.6} ry={RY * f * 1.6} fill="none" stroke={C.heat} strokeWidth={2.5} opacity={0.35 + 0.5 * f} />;
          })}
        </g>

        {/* titik P dan dE dari dua bagian berseberangan + semua bagian */}
        <g opacity={1 - sDisk}>
          <circle cx={PX} cy={PY} r={10} fill={C.gold} />
          <Label x={PX} y={PY - 36} size={26} color={C.gold} font="serif" italic>
            P
          </Label>
          {Array.from({length: N}, (_, k) => {
            const a = (k / N) * Math.PI * 2 + t * 0.15;
            const sx = RCX + RX * Math.cos(a) * 0.35;
            const sy = RCY + RY * Math.sin(a);
            const dx = PX - sx;
            const dy = PY - sy;
            const L = Math.hypot(dx, dy);
            const len = 95;
            const isPair = k === 4 || k === 12;
            return (
              <g key={k} opacity={dE * (isPair ? 1 : 0.25 + 0.3 * (1 - pair))}>
                <line x1={sx} y1={sy} x2={PX} y2={PY} stroke={C.heat} strokeOpacity={0.15} strokeWidth={1.5} />
                <line x1={PX} y1={PY} x2={PX + (dx / L) * len} y2={PY + (dy / L) * len} stroke={isPair ? C.force : C.muted} strokeWidth={isPair ? 4 : 2} />
                <Head x={PX + (dx / L) * (len + 6)} y={PY + (dy / L) * (len + 6)} ang={(Math.atan2(dy, dx) * 180) / Math.PI} color={isPair ? C.force : C.muted} s={isPair ? 9 : 6} />
              </g>
            );
          })}
          {/* komponen: tegak dicoret, sumbu dijumlah */}
          <g opacity={pair}>
            <line x1={PX} y1={PY} x2={PX + 160 * (Emag(zpx) / Emax)} y2={PY} stroke={C.gold} strokeWidth={8} />
            <Head x={PX + 168 * (Emag(zpx) / Emax)} y={PY} ang={0} color={C.gold} s={15} />
            <line x1={PX + 40} y1={PY - 90} x2={PX + 40} y2={PY + 90} stroke={C.heat} strokeWidth={3} strokeDasharray="5 5" />
            <Label x={PX + 60} y={PY - 100} size={22} color={C.heat} anchor="start">
              tegak: saling hapus
            </Label>
          </g>
        </g>

        {/* grafik E(z) */}
        <g transform="translate(1240 840)" opacity={ramp(t, cue(3) - 0.2, cue(3) + 0.6) * (1 - sDisk)}>
          <line x1={0} y1={0} x2={540} y2={0} stroke={C.faint} strokeWidth={2} />
          <line x1={0} y1={0} x2={0} y2={-280} stroke={C.faint} strokeWidth={2} />
          <path d={Array.from({length: 80}, (_, i) => {
            const z = (700 * i) / 79;
            return `${i ? 'L' : 'M'}${((z / 700) * 520).toFixed(1)},${(-250 * Emag(z) / Emax).toFixed(1)}`;
          }).join(' ')} fill="none" stroke={C.force} strokeWidth={4} />
          <circle cx={(zpx / 700) * 520} cy={-250 * Emag(zpx) / Emax} r={9} fill={C.gold} />
          <line x1={((Rpx / Math.SQRT2) / 700) * 520} y1={0} x2={((Rpx / Math.SQRT2) / 700) * 520} y2={-255} stroke={C.gold} strokeWidth={2} strokeDasharray="4 5" />
          <Label x={((Rpx / Math.SQRT2) / 700) * 520} y={26} size={20} color={C.gold} font="mono">
            R/√2 ≈ 3,5 cm
          </Label>
          <Label x={520} y={26} size={20} color={C.muted} font="mono">
            z
          </Label>
          <Label x={20} y={-265} size={22} color={C.force} font="mono" anchor="start">
            E(z)
          </Label>
        </g>
        {/* cakram → bidang */}
        <g transform="translate(1240 840)" opacity={sDisk}>
          <line x1={0} y1={0} x2={540} y2={0} stroke={C.faint} strokeWidth={2} />
          <line x1={0} y1={0} x2={0} y2={-280} stroke={C.faint} strokeWidth={2} />
          <line x1={0} y1={-220} x2={540} y2={-220} stroke={C.gold} strokeWidth={2} strokeDasharray="6 6" />
          <Label x={530} y={-245} size={22} color={C.gold} font="mono" anchor="end">
            σ / 2ε₀
          </Label>
          <path d={Array.from({length: 60}, (_, i) => {
            const z = 0.02 + (3 * i) / 59;
            const Rr = (nRings / 10) * 3;
            return `${i ? 'L' : 'M'}${((z / 3) * 520).toFixed(1)},${(-220 * (1 - z / Math.sqrt(z * z + Rr * Rr))).toFixed(1)}`;
          }).join(' ')} fill="none" stroke={C.force} strokeWidth={4} />
          <Label x={260} y={30} size={20} color={C.muted} font="mono">
            makin lebar cakram, makin datar
          </Label>
        </g>
      </Stage>

      <Board
        t={t}
        op={1}
        y={330}
        title="Medan dari muatan tersebar"
        accent={C.heat}
        size={27}
        items={[
          {at: wordOf(0, 'potong'), node: <>potong menjadi bagian kecil dq</>, color: C.heat},
          {at: wordOf(1, 'integral'), node: <>E = ∫ dE (jumlah vektor)</>, color: C.force},
          {at: wordOf(2, 'meniadakan'), node: <>cincin: komponen tegak saling hapus</>, color: C.heat},
          {at: wordOf(3, 'puncak'), node: <>nol di pusat, puncak di R/√2</>, color: C.gold},
          {at: wordOf(4, 'cincin-cincin'), node: <>cakram lebar → σ/2ε₀ (hasil Gauss)</>, color: C.gold},
        ]}
      />
    </AbsoluteFill>
  );
};
