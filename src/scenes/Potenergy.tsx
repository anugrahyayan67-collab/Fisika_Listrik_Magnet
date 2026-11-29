import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {Board, Charge as Pt, Head, Ion, Steps, slot} from '../components/elec';
import {Frac, Label, Stage, Sup, pointAlong} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// 12.6 Energi potensial listrik: vektor ruwet → satu angka energi; usaha tak bergantung lintasan (dua jalur, penghitung
// sama) ↔ mendaki bukit; W_medan = −ΔU; U = kq₁q₂/r; contoh 5 nC & 2 µC pada 30 cm → 0,30 mJ; kurva U(r) sejenis
// (naik) vs berlainan (sumur) → ikatan kimia = lembah energi.

const ten = (e: number | string) => (
  <>
    10<Sup>{e}</Sup>
  </>
);

const PATH1: [number, number][] = [
  [980, 470],
  [880, 300],
  [700, 250],
  [560, 330],
  [520, 470],
];
const PATH2: [number, number][] = [
  [980, 470],
  [900, 620],
  [760, 700],
  [620, 640],
  [520, 470],
];

export const Potenergy: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const sA = slot(t, -0.2, cue(1) + 0.1);
  const sB = slot(t, cue(1) - 0.1, cue(2) + 0.1);
  const sC = slot(t, cue(2) - 0.1, cue(3) + 0.3);
  const sD = slot(t, cue(3) + 0.1, cue(6) + 0.1);
  const sE = ramp(t, cue(6) - 0.1, cue(6) + 0.6);

  // A: kekusutan panah vektor memudar, angka energi muncul
  const tidy = ramp(t, wordOf(0, 'energi') - 0.4, wordOf(0, 'energi') + 1);
  // B: dua lintasan, penghitung usaha sama
  const u = ramp(t, cue(1) + 0.6, cue(1) + 3.6, EASE_IN_OUT);
  const p1 = pointAlong(PATH1, u);
  const p2 = pointAlong(PATH2, u);
  const W = 0.3 * u;
  // C: bukit
  const hk = ramp(t, cue(2) + 0.2, cue(2) + 3, EASE_IN_OUT);
  // E: kurva U(r)
  const roll = ramp(t, cue(7) + 0.3, cue(7) + 2.5, EASE_IN_OUT);
  const Ux = (r: number, s: number) => (s * 300) / r;
  const X0 = 180;
  const Y0 = 480;
  const sx = (r: number) => X0 + r * 90;
  const well = (r: number) => -300 / r + 90 / r ** 5; // tarik + tolak jarak dekat (sumur)

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* A */}
        <g opacity={sA}>
          {Array.from({length: 26}, (_, k) => {
            const a = k * 2.4 + t * 0.2;
            const x = 560 + 280 * Math.cos(k * 1.7) * (1 - tidy * 0.8);
            const y = 470 + 220 * Math.sin(k * 2.3) * (1 - tidy * 0.8);
            return (
              <g key={k} opacity={1 - tidy}>
                <line x1={x} y1={y} x2={x + 70 * Math.cos(a)} y2={y + 70 * Math.sin(a)} stroke={C.force} strokeWidth={4} />
                <Head x={x + 76 * Math.cos(a)} y={y + 76 * Math.sin(a)} ang={(a * 180) / Math.PI} color={C.force} s={9} />
              </g>
            );
          })}
          <g opacity={tidy}>
            <circle cx={560} cy={470} r={150 + 6 * Math.sin(t * 2)} fill="rgba(255,138,61,0.12)" stroke={C.kin} strokeWidth={4} />
            <Label x={560} y={450} size={84} color={C.kin} weight={700}>
              U
            </Label>
            <Label x={560} y={530} size={28} color={C.kin} font="mono">
              satu angka, tanpa arah
            </Label>
          </g>
        </g>

        {/* B: dua lintasan */}
        <g opacity={sB}>
          <Pt x={300} y={470} r={40} sign={1} t={t} />
          <path d={PATH1.map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1]}`).join(' ')} fill="none" stroke={C.cyan} strokeWidth={3} strokeDasharray="8 7" />
          <path d={PATH2.map((p, i) => `${i ? 'L' : 'M'}${p[0]},${p[1]}`).join(' ')} fill="none" stroke={C.spr} strokeWidth={3} strokeDasharray="8 7" />
          <Pt x={p1[0]} y={p1[1]} r={22} sign={1} t={t} />
          <Pt x={p2[0]} y={p2[1]} r={22} sign={1} t={t} op={0.85} />
          <Label x={760} y={200} size={28} color={C.cyan} font="mono">
            {`W₁ = ${W.toFixed(2).replace('.', ',')} mJ`}
          </Label>
          <Label x={760} y={760} size={28} color={C.spr} font="mono">
            {`W₂ = ${W.toFixed(2).replace('.', ',')} mJ`}
          </Label>
        </g>

        {/* C: bukit */}
        <g opacity={sC}>
          <path d="M80,760 C300,760 380,330 600,300 C820,330 900,760 1140,760 Z" fill="rgba(79,227,160,0.12)" stroke={C.work} strokeWidth={3} />
          <line x1={80} y1={300} x2={1140} y2={300} stroke={C.muted} strokeWidth={2} strokeDasharray="6 8" />
          <line x1={80} y1={760} x2={1140} y2={760} stroke={C.muted} strokeWidth={2} strokeDasharray="6 8" />
          {(() => {
            const a = mix(80, 600, hk);
            const yA = 760 - 460 * (0.5 - 0.5 * Math.cos(Math.PI * hk));
            return <circle cx={a} cy={yA - 14} r={14} fill={C.kin} />;
          })()}
          <Label x={600} y={250} size={28} color={C.ink}>
            usaha hanya bergantung pada Δh
          </Label>
        </g>

        {/* D: dua muatan + U = kq₁q₂/r */}
        <g opacity={sD}>
          <Pt x={380} y={470} r={38} sign={1} t={t} />
          <Pt x={680 + 20 * Math.sin(t * 0.8)} y={470} r={30} sign={1} t={t} />
          <line x1={380} y1={570} x2={680 + 20 * Math.sin(t * 0.8)} y2={570} stroke={C.ink} strokeWidth={2.5} />
          <Label x={530} y={605} size={30} color={C.ink} font="serif" italic>
            r
          </Label>
          <Label x={380} y={390} size={28} color={C.heat} font="mono">
            5 nC
          </Label>
          <Label x={680} y={390} size={28} color={C.heat} font="mono">
            2 μC
          </Label>
        </g>

        {/* E: kurva U(r) */}
        <g opacity={sE}>
          <line x1={X0} y1={Y0} x2={1140} y2={Y0} stroke={C.faint} strokeWidth={2} />
          <line x1={X0} y1={160} x2={X0} y2={820} stroke={C.faint} strokeWidth={2} />
          <Label x={1130} y={Y0 + 30} size={24} color={C.muted} font="serif" italic>
            r
          </Label>
          <Label x={X0 - 22} y={180} size={26} color={C.kin} font="serif" italic anchor="start">
            U
          </Label>
          <path d={Array.from({length: 90}, (_, i) => {
            const r = 1.12 * (10.5 / 1.12) ** (i / 89); // mulai dari U ≈ 270 px: tanpa potongan datar di atas
            return `${i ? 'L' : 'M'}${sx(r).toFixed(1)},${(Y0 - Ux(r, 1)).toFixed(1)}`;
          }).join(' ')} fill="none" stroke={C.heat} strokeWidth={4} />
          <Label x={sx(1.6)} y={250} size={26} color={C.heat} anchor="start">
            sejenis: naik saat mendekat
          </Label>
          <path d={Array.from({length: 120}, (_, i) => {
            const r = 0.66 * (10.5 / 0.66) ** (i / 119); // dinding tolak mulai dari U ≈ 270 px
            return `${i ? 'L' : 'M'}${sx(r).toFixed(1)},${(Y0 - well(r)).toFixed(1)}`;
          }).join(' ')} fill="none" stroke={C.pot} strokeWidth={4} opacity={ramp(t, wordOf(6, 'berlainan') - 0.2, wordOf(6, 'berlainan') + 0.6)} />
          <Label x={sx(3.5)} y={Y0 + 120} size={26} color={C.pot} anchor="start" opacity={ramp(t, wordOf(6, 'berlainan'), wordOf(6, 'berlainan') + 0.6)}>
            berlainan: turun, membentuk lembah
          </Label>
          {/* bola di lembah = ikatan */}
          {(() => {
            const r = mix(6, 1.107, roll) + 0.05 * Math.sin(t * 3) * roll;
            return (
              <g opacity={ramp(t, cue(7), cue(7) + 0.5)}>
                <Ion x={sx(r)} y={Y0 - well(r) - 26} r={22} label="" color={C.gold} t={t} />
                <Label x={sx(1.107) + 50} y={Y0 - well(1.107) + 56} size={26} color={C.gold} anchor="start" opacity={roll}>
                  ikatan = lembah energi
                </Label>
              </g>
            );
          })()}
        </g>
      </Stage>

      <Board
        t={t}
        op={slot(t, 0.3, cue(5) - 0.1)}
        title="Catatan: energi potensial"
        accent={C.kin}
        items={[
          {at: wordOf(0, 'energi'), node: <>energi: skalar, lebih ringan dari vektor</>, color: C.kin},
          {at: wordOf(1, 'lintasannya'), node: <>usaha tak bergantung lintasan?</>, color: C.cyan},
          {at: wordOf(3, 'konservatif'), node: <>gaya listrik statis konservatif</>, color: C.work},
          {at: wordOf(3, 'berkurangnya'), node: <>W<sub>medan</sub> = −ΔU</>, color: C.kin},
          {at: wordOf(4, 'Coulomb'), node: <>U = k q₁ q₂ / r &nbsp;(tanda ikut)</>, color: C.gold},
        ]}
      />
      <Steps
        x={1490}
        y={500}
        t={t}
        op={slot(t, cue(5) - 0.1, cue(6) + 0.1)}
        accent={C.kin}
        title="Contoh: energi sepasang muatan"
        size={32}
        rows={[
          {at: cue(5) + 0.2, node: <>q₁ = 5 × {ten('−9')} C, q₂ = 2 × {ten('−6')} C, r = 0,30 m</>},
          {at: wordOf(5, 'hasilnya'), node: <>U = <Frac n={<>(8,99 × {ten(9)})(5 × {ten('−9')})(2 × {ten('−6')})</>} d="0,30" /></>},
          {at: wordOf(5, 'tiga', 1), node: <>U ≈ 3,0 × {ten('−4')} J = 0,30 mJ</>, hl: true},
        ]}
      />
      <Board
        t={t}
        op={sE}
        title="Bahasa kimia"
        accent={C.pot}
        items={[
          {at: wordOf(6, 'sejenis'), node: <>sejenis didekatkan: perlu energi</>, color: C.heat},
          {at: wordOf(6, 'melepaskan'), node: <>berlainan didekatkan: energi lepas</>, color: C.pot},
          {at: wordOf(7, 'Ikatan'), node: <>ikatan terbentuk saat energi turun</>, color: C.gold},
          {at: wordOf(7, 'mendaki'), node: <>memutus ikatan = mendaki kembali</>, color: C.kin},
        ]}
      />
    </AbsoluteFill>
  );
};
