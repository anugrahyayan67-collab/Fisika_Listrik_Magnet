import React from 'react';
import {AbsoluteFill, interpolateColors} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {PARTS} from '../components/ChapterHeading';
import {Frac, Stage, Sup} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Rangkuman: tujuh kartu bagian (warna PARTS) tersusun dua baris; tiap baris narasi menyalakan kartunya beserta rumus
// intinya (kartu lama tetap, sedikit redup). Baris akhir: arus di kawat memunculkan lingkaran medan magnet ungu samar.

const CARDS: {part: number; line: number; f: React.ReactNode}[] = [
  {part: 1, line: 1, f: <>F = <Frac n="k q₁ q₂" d="r²" /></>},
  {part: 2, line: 2, f: <>Φ<sub>E</sub> = <Frac n={<>Q<sub>dalam</sub></>} d="ε₀" /></>},
  {part: 3, line: 3, f: <>C = <Frac n="κ ε₀ A" d="d" />,&nbsp; ε<sub>r</sub> = 78,5</>},
  {part: 4, line: 4, f: <>p = δ e d,&nbsp; λ<sub>D</sub></>},
  {part: 5, line: 5, f: <>V = I R,&nbsp; P = I²R</>},
  {part: 6, line: 5, f: <>Σ I = 0,&nbsp; τ = R C</>},
  {part: 7, line: 6, f: <>n = <Frac n="Q" d="z F" />,&nbsp; ΔG = −zFE</>},
];

export const Recap: React.FC = () => {
  const {t, cue, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const mag = ramp(t, cue(7) - 0.2, cue(7) + 1.2);
  const cardsOp = 1 - 0.55 * mag;

  return (
    <AbsoluteFill style={{opacity: out}}>
      {/* kawat berarus + lingkaran medan magnet (cuplikan video berikutnya) */}
      <Stage>
        <g opacity={mag}>
          <line x1={960} y1={140} x2={960} y2={900} stroke="#d8a070" strokeWidth={10} strokeLinecap="round" />
          {Array.from({length: 8}, (_, k) => {
            const u = (((t * 0.4 + k / 8) % 1) + 1) % 1;
            return <circle key={k} cx={960} cy={900 - 760 * u} r={6} fill={C.cyan} opacity={Math.min(1, u * 8, (1 - u) * 8)} />;
          })}
          {[90, 170, 260, 360].map((r, k) => (
            <g key={r}>
              <ellipse cx={960} cy={520} rx={r} ry={r * 0.32} fill="none" stroke={C.spr} strokeWidth={3} strokeOpacity={0.7 - k * 0.12} strokeDasharray="14 10" strokeDashoffset={-t * 30 * (k % 2 ? 1 : -1) * 0 - t * 30} />
            </g>
          ))}
          <text x={1340} y={430} fontFamily={FONT.serif} fontStyle="italic" fontWeight={700} fontSize={44} fill={C.spr}>B</text>
          <text x={990} y={170} fontFamily={FONT.serif} fontStyle="italic" fontWeight={700} fontSize={40} fill={C.cyan}>I</text>
        </g>
      </Stage>
      {CARDS.map((c, i) => {
        const on = ramp(t, cue(c.line) - 0.1 + (c.part === 6 ? 1.2 : 0), cue(c.line) + 0.6 + (c.part === 6 ? 1.2 : 0));
        const live = c.part === 6 ? ramp(t, cue(5) + 1.1, cue(5) + 1.6) * (1 - ramp(t, cue(6) - 0.2, cue(6) + 0.3)) : ramp(t, cue(c.line) - 0.1, cue(c.line) + 0.5) * (1 - ramp(t, cue(c.line + 1) - 0.2, cue(c.line + 1) + 0.3));
        const col = PARTS[c.part].color;
        const row = i < 4 ? 0 : 1;
        const col4 = row ? i - 4 : i;
        const x = row ? 300 + col4 * 440 + 220 : 120 + col4 * 440;
        const y = row ? 590 : 250;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y + (1 - on) * 30,
              width: 400,
              height: 250,
              opacity: on * cardsOp,
              borderRadius: 20,
              background: 'linear-gradient(160deg, rgba(22,34,72,0.94), rgba(10,16,36,0.94))',
              border: `1.5px solid ${col}77`,
              borderTop: `6px solid ${col}`,
              boxShadow: `0 18px 40px rgba(0,0,0,0.45)`,
              transform: `scale(${1 + 0.04 * live})`,
              padding: '18px 24px',
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
            }}
          >
            <div style={{fontFamily: FONT.mono, fontSize: 19, letterSpacing: 2, color: col, textTransform: 'uppercase'}}>{`Bagian ${c.part}`}</div>
            <div style={{fontFamily: FONT.head, fontSize: 30, fontWeight: 600, color: C.ink}}>{PARTS[c.part].label.replace(/^Bagian \d+ · /, '')}</div>
            <div style={{fontFamily: FONT.serif, fontSize: 32, color: interpolateColors(live, [0, 1], [C.ink, col]), whiteSpace: 'nowrap', marginTop: 'auto'}}>{c.f}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 0, right: 0, top: 175, textAlign: 'center', fontFamily: FONT.head, fontSize: 30, color: C.muted, opacity: ramp(t, 0.2, 1) * (1 - mag)}}>
        tujuh bagian, satu hukum: Coulomb
      </div>
    </AbsoluteFill>
  );
};

void mix;
void Sup;
