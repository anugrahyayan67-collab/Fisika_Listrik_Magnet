import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {Board, Charge as Pt, Steps, Tag, slot} from '../components/elec';
import {Frac, Label, Stage, Sup} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// 12.6 Potensial listrik: U sebanding muatan uji → V = U/q₀ (milik sumber); potensial = ketinggian: "bukit" ungu di sekitar
// +Q (kontur), muatan + menggelinding turun; contoh 5 nC pada 0,30 m → 150 V; dua sumber (+2 nC/30 cm, −3 nC/40 cm)
// → jumlah skalar 59,9 − 67,4 = −7,5 V.

const ten = (e: number | string) => (
  <>
    10<Sup>{e}</Sup>
  </>
);
const QX = 470;
const QY = 480;

export const Potential: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const sA = slot(t, -0.2, cue(4) + 0.1);
  const sB = ramp(t, cue(4) - 0.1, cue(4) + 0.6);

  const dbl = ramp(t, wordOf(0, 'ganti') - 0.2, wordOf(0, 'ganti') + 0.8);
  const hill = ramp(t, cue(2) - 0.3, cue(2) + 1.2);
  // bola + menggelinding menuruni bukit potensial
  const rr = 70 + ((t - cue(2)) * 60) % 360;
  const ballOp = ramp(t, cue(2) + 0.5, cue(2) + 1) * Math.min(1, (430 - rr) / 60);
  const ang = -0.6 + 0.2 * Math.sin(t * 0.2);

  // B: titik P dengan dua sumber
  const PX = 760;
  const PY = 650;
  const A: [number, number] = [PX - 300 * 0.8, PY - 300 * 0.6]; // 30 cm
  const B: [number, number] = [PX + 400 * 0.4, PY - 400 * 0.9165]; // 40 cm
  const sumOp = ramp(t, wordOf(5, 'jumlahkan') - 0.2, wordOf(5, 'jumlahkan') + 0.8);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <defs>
          <radialGradient id="vhill" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#c99bff" stopOpacity="0.75" />
            <stop offset="35%" stopColor="#8a5cf0" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#3a2a80" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g opacity={sA}>
          <circle cx={QX} cy={QY} r={440} fill="url(#vhill)" opacity={hill} />
          {[80, 130, 190, 260, 340, 430].map((r, k) => (
            <circle key={r} cx={QX} cy={QY} r={r + 4 * Math.sin(t * 1.2 + k)} fill="none" stroke={C.spr} strokeOpacity={0.25 + 0.5 * hill * (1 - k / 7)} strokeWidth={2.5} strokeDasharray={k % 2 ? '6 8' : undefined} />
          ))}
          {[130, 260, 430].map((r, k) => (
            <Label key={r} x={QX + r * Math.cos(-0.25)} y={QY + r * Math.sin(-0.25) - 12} size={22} color={C.spr} font="mono" opacity={hill}>
              {['V tinggi', 'V sedang', 'V rendah'][k]}
            </Label>
          ))}
          <Pt x={QX} y={QY} r={42} sign={1} t={t} />
          <Label x={QX} y={QY + 70} size={26} color={C.heat} font="serif" italic>
            +Q
          </Label>
          {/* muatan uji q₀ → 2q₀ di titik yang sama */}
          <g opacity={1 - hill}>
            <Pt x={QX + 300} y={QY} r={mix(14, 20, dbl)} sign={1} t={t} glow={false} />
            <Tag x={QX + 300} y={QY - 70} text="q₀ → U" color={C.kin} size={28} op={1 - dbl} />
            <Tag x={QX + 300} y={QY - 70} text="2q₀ → 2U" color={C.kin} size={28} op={dbl} />
            <Tag x={QX + 300} y={QY + 70} text="U/q₀ tetap" color={C.spr} size={28} op={ramp(t, cue(1) - 0.2, cue(1) + 0.4)} />
          </g>
          {/* bola menggelinding turun */}
          <g opacity={Math.max(0, ballOp)}>
            <Pt x={QX + rr * Math.cos(ang)} y={QY + rr * Math.sin(ang)} r={16} sign={1} t={t} glow={false} />
          </g>
          <Tag x={QX + 300} y={QY + 300} text="r = 30 cm: V = 150 V" color={C.spr} op={ramp(t, wordOf(3, 'seratus') - 0.2, wordOf(3, 'seratus') + 0.5)} size={26} />
        </g>

        {/* B: dua sumber, jumlah skalar */}
        <g opacity={sB}>
          <circle cx={A[0]} cy={A[1]} r={200} fill="url(#vhill)" opacity={0.55} />
          <circle cx={B[0]} cy={B[1]} r={220} fill="rgba(77,168,255,0.16)" />
          <line x1={A[0]} y1={A[1]} x2={PX} y2={PY} stroke={C.heat} strokeWidth={2.5} strokeDasharray="7 6" />
          <line x1={B[0]} y1={B[1]} x2={PX} y2={PY} stroke={C.pot} strokeWidth={2.5} strokeDasharray="7 6" />
          <Pt x={A[0]} y={A[1]} r={32} sign={1} t={t} />
          <Pt x={B[0]} y={B[1]} r={36} sign={-1} t={t} />
          <Tag x={A[0]} y={A[1] - 70} text="+2 nC" color={C.heat} />
          <Tag x={B[0]} y={B[1] - 74} text="−3 nC" color={C.pot} />
          <Label x={(A[0] + PX) / 2 - 40} y={(A[1] + PY) / 2 + 20} size={24} color={C.heat} font="mono">
            30 cm
          </Label>
          <Label x={(B[0] + PX) / 2 + 50} y={(B[1] + PY) / 2} size={24} color={C.pot} font="mono">
            40 cm
          </Label>
          <circle cx={PX} cy={PY} r={11} fill={C.gold} />
          <Label x={PX + 26} y={PY + 28} size={28} color={C.gold} font="serif" italic anchor="start">
            P
          </Label>
          {/* batang potensial: +59,9 dan −67,4 → −7,5 (sumbu nol di tengah) */}
          <g transform="translate(150 740)" opacity={sumOp}>
            <line x1={0} y1={0} x2={620} y2={0} stroke={C.faint} strokeWidth={2} />
            <rect x={40} y={-59.9 * 1.4} width={110} height={59.9 * 1.4} rx={8} fill={C.heat} opacity={0.85} />
            <rect x={230} y={0} width={110} height={67.4 * 1.4} rx={8} fill={C.pot} opacity={0.85} />
            <rect x={440} y={0} width={110} height={7.5 * 1.4 * ramp(t, wordOf(5, 'minus'), wordOf(5, 'minus') + 0.6)} rx={4} fill={C.gold} />
            <Label x={95} y={-59.9 * 1.4 - 20} size={22} color={C.heat} font="mono">+59,9 V</Label>
            <Label x={285} y={67.4 * 1.4 + 22} size={22} color={C.pot} font="mono">−67,4 V</Label>
            <Label x={495} y={-22} size={24} color={C.gold} font="mono">−7,5 V</Label>
          </g>
        </g>
      </Stage>

      <Board
        t={t}
        op={slot(t, 0.3, cue(3) + 0.1)}
        title="Catatan: potensial listrik"
        accent={C.spr}
        items={[
          {at: wordOf(0, 'ganti'), node: <>U ∝ q₀, jadi U/q₀ milik sumber</>, color: C.kin},
          {at: wordOf(1, 'volt'), node: <>V = U / q₀ = kQ / r &nbsp;(1 V = 1 J/C)</>, color: C.spr},
          {at: wordOf(2, 'ketinggian'), node: <>potensial ≈ ketinggian</>, color: C.spr},
          {at: wordOf(2, 'tegangan'), node: <>+ mengalir dari V tinggi ke rendah</>, color: C.heat},
        ]}
      />
      <Steps
        x={1490}
        y={480}
        t={t}
        op={slot(t, cue(3) - 0.1, cue(4) + 0.1)}
        accent={C.spr}
        title="Contoh: potensial satu muatan"
        size={32}
        rows={[
          {at: cue(3) + 0.2, node: <>V = <Frac n={<>(8,99 × {ten(9)})(5 × {ten('−9')})</>} d="0,30" /></>},
          {at: wordOf(3, 'seratus'), node: <>V ≈ 150 V</>, hl: true},
        ]}
      />
      <Steps
        x={1490}
        y={470}
        t={t}
        op={sB}
        accent={C.spr}
        title="Dua sumber: jumlah skalar"
        size={31}
        rows={[
          {at: cue(4) + 0.4, node: <>V₁ = <Frac n={<>k(+2 × {ten('−9')})</>} d="0,30" /> ≈ +59,9 V</>},
          {at: cue(4) + 1.6, node: <>V₂ = <Frac n={<>k(−3 × {ten('−9')})</>} d="0,40" /> ≈ −67,4 V</>},
          {at: wordOf(5, 'minus'), node: <>V = V₁ + V₂ ≈ −7,5 V</>, hl: true},
          {at: wordOf(5, 'skalar'), node: <>tanpa arah: cukup dijumlah</>},
        ]}
      />
    </AbsoluteFill>
  );
};
