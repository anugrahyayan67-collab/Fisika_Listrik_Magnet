import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {Board, Head, Steps, slot} from '../components/elec';
import {Frac, Label, Stage} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// 12.8 Dielektrik: lempeng isolator meluncur ke celah (Q tetap); molekul polar berputar searah medan, molekul tak polar
// terpolarisasi; muatan terikat di permukaan → medan dalam melemah (E₀/κ), V turun, C = Q/V naik κ kali;
// Contoh 12.40 mika (κ = 5,4): 89 pF → 480 pF; superkapasitor: lapisan ion 0,5 nm pada karbon berpori.

const X0 = 220;
const X1 = 940;
const YT = 300;
const YB = 640;

export const Dielectric: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const sA = slot(t, -0.2, cue(5) + 0.1);
  const sB = ramp(t, cue(5) - 0.1, cue(5) + 0.6);

  const slide = ramp(t, cue(0) + 0.6, cue(0) + 3, EASE_IN_OUT);
  const slabX = mix(1150, X0 + 30, slide);
  const align = ramp(t, cue(1) - 0.2, cue(1) + 1.8);
  const bound = ramp(t, cue(2) - 0.2, cue(2) + 1.2);
  const weak = ramp(t, cue(3) - 0.2, cue(3) + 1.2);
  const fieldLen = 1 - 0.6 * weak; // medan dalam melemah (ilustratif)

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <defs>
          <linearGradient id="slab" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffd77a" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#c8962e" stopOpacity="0.18" />
          </linearGradient>
        </defs>
        <g opacity={sA}>
          <rect x={X0} y={YT - 16} width={X1 - X0} height={16} rx={5} fill={C.heat} opacity={0.9} />
          <rect x={X0} y={YB} width={X1 - X0} height={16} rx={5} fill={C.pot} opacity={0.9} />
          {Array.from({length: 10}, (_, k) => {
            const x = X0 + 36 + k * 72;
            return (
              <g key={k}>
                <text x={x} y={YT - 28} textAnchor="middle" fontFamily="Space Grotesk" fontWeight={700} fontSize={26} fill={C.heat}>+</text>
                <text x={x} y={YB + 50} textAnchor="middle" fontFamily="Space Grotesk" fontWeight={700} fontSize={28} fill={C.pot}>−</text>
              </g>
            );
          })}
          {/* lempeng dielektrik */}
          <rect x={slabX} y={YT + 18} width={X1 - X0 - 60} height={YB - YT - 36} rx={14} fill="url(#slab)" stroke={C.gold} strokeWidth={3} />
          {/* molekul polar di dalam lempeng: berputar dari acak ke searah medan (medan ke bawah, + atas) */}
          {Array.from({length: 24}, (_, k) => {
            const cx = slabX + 50 + (k % 8) * 82;
            const cy = YT + 70 + Math.floor(k / 8) * 100;
            const rand = k * 2.3 + t * (0.6 + (k % 3) * 0.2);
            const ang = mix(rand, Math.PI / 2 + 0.25 * Math.sin(t * 2 + k), align);
            const dx = 22 * Math.cos(ang);
            const dy = 22 * Math.sin(ang);
            return (
              <g key={k}>
                <line x1={cx - dx} y1={cy - dy} x2={cx + dx} y2={cy + dy} stroke="#c8cfe6" strokeWidth={3} />
                {/* searah medan (ke bawah): ujung − menghadap pelat +, ujung + menghadap pelat − */}
                <circle cx={cx - dx} cy={cy - dy} r={9} fill={C.pot} />
                <circle cx={cx + dx} cy={cy + dy} r={9} fill={C.heat} />
              </g>
            );
          })}
          {/* muatan terikat di permukaan lempeng */}
          <g opacity={bound * slide}>
            {Array.from({length: 9}, (_, k) => (
              <g key={k}>
                <text x={slabX + 40 + k * 76} y={YT + 46} textAnchor="middle" fontFamily="Space Grotesk" fontWeight={700} fontSize={24} fill={C.pot}>−</text>
                <text x={slabX + 40 + k * 76} y={YB - 26} textAnchor="middle" fontFamily="Space Grotesk" fontWeight={700} fontSize={22} fill={C.heat}>+</text>
              </g>
            ))}
            <Label x={X1 + 20} y={YT + 40} size={22} color={C.pot} anchor="start">muatan terikat</Label>
          </g>
          {/* panah medan: pelat (ke bawah) dan medan dalam yang melemah */}
          {[0, 1, 2].map((k) => {
            const x = 180;
            return k === 0 ? (
              <g key={k}>
                <line x1={x} y1={YT + 20} x2={x} y2={YT + 20 + 300 * fieldLen} stroke={C.force} strokeWidth={7} />
                <Head x={x} y={YT + 26 + 300 * fieldLen} ang={90} color={C.force} s={14} />
                <Label x={x - 20} y={YT + 10} size={26} color={C.force} anchor="end" font="serif" italic>E</Label>
              </g>
            ) : null;
          })}
          <Label x={(X0 + X1) / 2} y={YB + 110} size={28} color={C.gold} font="mono" opacity={weak}>
            Q tetap: E dan V turun κ kali → C naik κ kali
          </Label>
        </g>

        {/* B: superkapasitor — pori karbon dengan lapisan ion */}
        <g opacity={sB}>
          {Array.from({length: 7}, (_, k) => {
            const y = 230 + k * 85;
            const ph = 6 * Math.sin(t + k);
            return (
              <g key={k}>
                <path d={`M120,${y} C320,${y - 30 + ph} 520,${y + 30} 720,${y + ph} S1000,${y - 20} 1100,${y}`} fill="none" stroke="#4a5068" strokeWidth={24} strokeLinecap="round" />
                {Array.from({length: 14}, (_, j) => (
                  <circle key={j} cx={150 + j * 68} cy={y - 24 + 4 * Math.sin(t * 2 + j + k)} r={8} fill={k % 2 ? C.work : C.spr} opacity={0.9} />
                ))}
              </g>
            );
          })}
          <Label x={610} y={860} size={26} color={C.muted}>
            karbon berpori ≈ 1000 m²/g, lapisan ion ≈ 0,5 nm
          </Label>
        </g>
      </Stage>

      <Board
        t={t}
        op={slot(t, 0.3, cue(4) - 0.1)}
        title="Catatan: dielektrik"
        accent={C.gold}
        items={[
          {at: wordOf(0, 'dielektrik'), node: <>isolator di celah: dielektrik</>, color: C.gold},
          {at: wordOf(1, 'polar'), node: <>molekul polar berputar searah medan</>, color: C.heat},
          {at: wordOf(2, 'awan'), node: <>tak polar: awan elektron bergeser</>, color: C.pot},
          {at: wordOf(2, 'terikat'), node: <>muatan terikat melawan medan pelat</>, color: C.spr},
          {at: wordOf(3, 'kapa'), node: <>E = E₀/κ,&nbsp; C = κ C₀</>, color: C.gold},
        ]}
      />
      <Steps
        x={1490}
        y={480}
        t={t}
        op={slot(t, cue(4) - 0.1, cue(5) + 0.1)}
        accent={C.gold}
        title="Contoh: kapasitor bermika"
        size={32}
        rows={[
          {at: cue(4) + 0.2, label: 'udara', node: <>C₀ = 89 pF</>},
          {at: cue(4) + 0.9, label: 'mika', node: <>κ = 5,4</>},
          {at: wordOf(4, 'Hasilnya'), node: <>C = κ C₀ = 5,4 × 89 ≈ 480 pF</>, hl: true},
        ]}
      />
      <Steps
        x={1490}
        y={480}
        t={t}
        op={sB}
        accent={C.work}
        title="Superkapasitor"
        size={31}
        rows={[
          {at: cue(5) + 0.3, node: <>C/A = <Frac n="κ ε₀" d="0,5 nm" /> ≈ 0,18 F/m²</>},
          {at: wordOf(5, 'seribu'), node: <>× 1000 m²/g ≈ 180 F per gram</>, hl: true},
        ]}
      />
    </AbsoluteFill>
  );
};
