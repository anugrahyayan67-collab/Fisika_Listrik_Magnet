import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, ramp} from '../anim';
import {Board, Charge as Pt, FieldLines, Head, Plan, Steps, Tag, fieldLines, pointAlongSafe, slot, type Q} from '../components/elec';
import {Frac, Label, Stage} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// 12.3 Garis medan: tiga aturan (singgung = arah; + → −, jumlah ∝ muatan; rapat = kuat, tak berpotongan),
// dipol vs dua muatan sejenis, lalu Contoh 12.13 titik bermedan nol (+9 nC di 0, −4 nC di 10 cm → x = 30 cm).
// Semua garis dihitung dari medan Coulomb muatan-muatan itu.

const AY = 470;

const ArrowH: React.FC<{x: number; y: number; dx: number; color: string; op?: number}> = ({x, y, dx, color, op = 1}) =>
  Math.abs(dx) < 4 || op <= 0.001 ? null : (
    <g opacity={op}>
      <line x1={x} y1={y} x2={x + dx - Math.sign(dx) * 12} y2={y} stroke={color} strokeWidth={6} strokeLinecap="round" />
      <Head x={x + dx} y={y} ang={dx > 0 ? 0 : 180} color={color} s={13} />
    </g>
  );

export const Fieldlines: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const sA = slot(t, -0.2, cue(5) + 0.1);
  const sB = ramp(t, cue(5) - 0.1, cue(5) + 0.6);

  // A1: +2q dan −q (16 garis keluar, 8 masuk)
  const like = ramp(t, wordOf(4, 'sejenis') - 0.3, wordOf(4, 'sejenis') + 0.9, EASE_IN_OUT);
  const qA: Q[] = [
    {p: [380, AY], q: 2},
    {p: [820, AY], q: -1},
  ];
  const qL: Q[] = [
    {p: [380, AY], q: 1},
    {p: [820, AY], q: 1},
  ];
  const linesA = fieldLines(qA, 0, 16, {box: [40, 1180, 140, 880]});
  const linesL = [...fieldLines(qL, 0, 12, {box: [40, 1180, 140, 880]}), ...fieldLines(qL, 1, 12, {box: [40, 1180, 140, 880]})];
  const grow = ramp(t, cue(0) + 0.6, cue(0) + 2.6);
  // titik yang menyusuri satu garis + panah singgung
  const tan = ramp(t, cue(1) + 0.2, cue(1) + 0.8) * (1 - ramp(t, cue(2) - 0.4, cue(2) + 0.1));
  const line5 = linesA[5]?.pts ?? [];
  const u = ((t - cue(1)) * 0.12) % 1;
  const pA = pointAlongSafe(line5, Math.max(0.05, u));
  const pB = pointAlongSafe(line5, Math.max(0.05, u) + 0.01);
  const ang = Math.atan2(pB[1] - pA[1], pB[0] - pA[0]);
  // aturan 3: dua kotak sama luas (dekat & jauh)
  const box3 = ramp(t, cue(3) - 0.2, cue(3) + 0.6) * (1 - like);

  // B: titik bermedan nol — skala 30 px per cm
  const X0 = 170;
  const PXC = 30;
  const xN = X0 + 10 * PXC;
  const qB: Q[] = [
    {p: [X0, AY], q: 9},
    {p: [xN, AY], q: -4},
  ];
  const linesB = fieldLines(qB, 0, 18, {box: [40, 1180, 140, 880]});
  // penanda uji menyapu sumbu lalu berhenti di 30 cm
  const sweep = ramp(t, cue(5) + 0.8, cue(6) + 3.5, EASE_IN_OUT);
  const lock = ramp(t, cue(8) - 0.2, cue(8) + 1.2, EASE_IN_OUT);
  const xs = (1 - lock) * (X0 - 120 + (1080 - (X0 - 120)) * (0.5 - 0.5 * Math.cos(Math.PI * 2 * sweep))) + lock * (X0 + 30 * PXC);
  const d1 = (xs - X0) / PXC;
  const d2 = (xs - xN) / PXC;
  const k = 8000;
  const near = (d: number) => Math.min(1, Math.max(0, (Math.abs(d) - 0.6) / 1.2)) ** 2; // memudar mulus saat melewati muatan
  const e1 = Math.sign(d1) * Math.min(220, (9 / Math.max(d1 * d1, 0.01)) * k) * near(d1);
  const e2 = -Math.sign(d2) * Math.min(220, (4 / Math.max(d2 * d2, 0.01)) * k) * near(d2);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <g opacity={sA}>
          <FieldLines lines={linesA} p={grow} t={t} op={0.85 * (1 - like)} />
          <FieldLines lines={linesL} p={1} t={t} op={0.85 * like} />
          <Pt x={380} y={AY} r={40} sign={1} t={t} />
          <g opacity={1 - like}>
            <Pt x={820} y={AY} r={30} sign={-1} t={t} />
          </g>
          <g opacity={like}>
            <Pt x={820} y={AY} r={36} sign={1} t={t} />
          </g>
          {(() => {
            const tg = ramp(t, wordOf(2, 'Banyaknya') - 0.3, wordOf(2, 'Banyaknya') + 0.4);
            return (
              <>
                <Tag x={380} y={AY - 90} text="+2q · 16 garis" color={C.heat} op={tg * (1 - like)} />
                <Tag x={820} y={AY - 90} text="−q · 8 garis" color={C.pot} op={tg * (1 - like)} />
                <Tag x={380} y={AY - 90} text="+q" color={C.heat} op={tg * like} />
                <Tag x={820} y={AY - 90} text="+q" color={C.heat} op={tg * like} />
              </>
            );
          })()}
          {/* singgung */}
          <g opacity={tan}>
            <circle cx={pA[0]} cy={pA[1]} r={9} fill={C.gold} />
            <line x1={pA[0]} y1={pA[1]} x2={pA[0] + 90 * Math.cos(ang)} y2={pA[1] + 90 * Math.sin(ang)} stroke={C.gold} strokeWidth={5} />
            <Head x={pA[0] + 96 * Math.cos(ang)} y={pA[1] + 96 * Math.sin(ang)} ang={(ang * 180) / Math.PI} color={C.gold} s={12} />
            <Label x={pA[0] + 40} y={pA[1] - 40} size={26} color={C.gold} font="serif" italic>
              E
            </Label>
          </g>
          {/* kotak rapat vs renggang */}
          <g opacity={box3}>
            <rect x={460} y={AY - 50} width={100} height={100} fill="none" stroke={C.cyan} strokeWidth={3} />
            <Label x={510} y={AY + 80} size={24} color={C.cyan}>
              rapat: kuat
            </Label>
            <rect x={140} y={170} width={100} height={100} fill="none" stroke={C.muted} strokeWidth={3} />
            <Label x={190} y={300} size={24} color={C.muted}>
              renggang: lemah
            </Label>
          </g>
          <circle cx={600} cy={AY} r={14 + 4 * Math.sin(t * 3)} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="5 5" opacity={like * ramp(t, wordOf(4, 'kosong') - 0.2, wordOf(4, 'kosong') + 0.5)} />
        </g>

        <g opacity={sB}>
          <FieldLines lines={linesB} p={ramp(t, cue(5), cue(5) + 1.6)} t={t} op={0.6} />
          <line x1={60} y1={AY + 110} x2={1160} y2={AY + 110} stroke={C.faint} strokeWidth={2.5} />
          {[0, 10, 20, 30].map((c) => (
            <g key={c}>
              <line x1={X0 + c * PXC} y1={AY + 100} x2={X0 + c * PXC} y2={AY + 120} stroke={C.muted} strokeWidth={2} />
              <Label x={X0 + c * PXC} y={AY + 148} size={24} color={C.muted} font="mono">
                {`${c} cm`}
              </Label>
            </g>
          ))}
          <Pt x={X0} y={AY} r={42} sign={1} t={t} />
          <Pt x={xN} y={AY} r={30} sign={-1} t={t} />
          <Tag x={X0} y={AY - 90} text="+9 nC" color={C.heat} />
          <Tag x={xN} y={AY - 90} text="−4 nC" color={C.pot} />
          {/* daerah: tengah searah (coret), kiri (+ menang), kanan (kandidat) */}
          <g opacity={ramp(t, wordOf(6, 'antara') - 0.2, wordOf(6, 'antara') + 0.5)}>
            <rect x={X0 + 40} y={AY - 190} width={xN - X0 - 80} height={60} rx={14} fill="rgba(255,79,100,0.12)" stroke={C.heat} strokeWidth={2} />
            <Label x={(X0 + xN) / 2} y={AY - 160} size={22} color={C.heat}>
              searah ✗
            </Label>
          </g>
          <g opacity={ramp(t, wordOf(6, 'kanan') - 0.2, wordOf(6, 'kanan') + 0.5)}>
            <rect x={xN + 40} y={AY - 190} width={600} height={60} rx={14} fill="rgba(79,227,160,0.12)" stroke={C.work} strokeWidth={2} />
            <Label x={xN + 340} y={AY - 160} size={22} color={C.work}>
              kanan: berlawanan, muatan kecil lebih dekat ✓
            </Label>
          </g>
          {/* penanda uji dan dua panah medan */}
          <circle cx={xs} cy={AY} r={9} fill={C.gold} opacity={ramp(t, cue(5) + 0.6, cue(5) + 1.0)} />
          <ArrowH x={xs} y={AY - 18} dx={e1} color={C.heat} op={ramp(t, cue(5) + 0.8, cue(5) + 1.2)} />
          <ArrowH x={xs} y={AY + 18} dx={e2} color={C.pot} op={ramp(t, cue(5) + 0.8, cue(5) + 1.2)} />
          <Tag x={X0 + 30 * PXC} y={AY + 210} text="E = 0 di x = 30 cm" color={C.gold} op={lock} size={28} />
        </g>
      </Stage>

      <Board
        t={t}
        op={sA}
        title="Tiga aturan garis medan"
        accent={C.force}
        items={[
          {at: wordOf(1, 'singgung'), node: <>1 · garis singgung = arah medan</>, color: C.gold},
          {at: wordOf(2, 'keluar'), node: <>2 · keluar dari +, masuk ke −</>, color: C.heat},
          {at: wordOf(2, 'Banyaknya'), node: <>&nbsp;&nbsp;&nbsp;jumlah garis ∝ besar muatan</>, color: C.heat},
          {at: wordOf(3, 'rapat'), node: <>3 · makin rapat, makin kuat</>, color: C.cyan},
          {at: wordOf(3, 'berpotongan'), node: <>&nbsp;&nbsp;&nbsp;tak pernah berpotongan</>, color: C.cyan},
          {at: wordOf(4, 'sejenis'), node: <>sejenis: garis saling menghindar</>, color: C.force},
        ]}
      />
      <Stage>
        <Plan
          t={t}
          op={sB}
          title="PETA BERPIKIR"
          nodes={[
            {id: 'x', label: 'letak E = 0', value: 'x = 30 cm', x: 1500, y: 210, ask: cue(5) + 0.3, solve: wordOf(8, 'tiga'), w: 220},
            {id: 'reg', label: 'daerah mana?', value: 'kanan −4 nC', x: 1340, y: 345, ask: wordOf(6, 'antara') - 0.3, solve: wordOf(6, 'carilah'), w: 220},
            {id: 'eq', label: 'syarat |E₁| = |E₂|', value: 'd₁ = 1,5 d₂', x: 1670, y: 345, ask: cue(7), solve: wordOf(7, 'setengah'), w: 240},
          ]}
          edges={[
            ['reg', 'x'],
            ['eq', 'x'],
          ]}
        />
      </Stage>
      <Steps
        x={1500}
        y={650}
        t={t}
        op={sB}
        accent={C.gold}
        size={30}
        rows={[
          {at: wordOf(7, 'Samakan'), node: <><Frac n="k(9 nC)" d="d₁²" /> = <Frac n="k(4 nC)" d="d₂²" /></>},
          {at: wordOf(7, 'tiga'), node: <><Frac n="d₁" d="d₂" /> = <Frac n="3" d="2" /> = 1,5</>},
          {at: wordOf(8, 'Selisih'), node: <>d₁ − d₂ = 10 cm ⇒ d₂ = 20 cm</>},
          {at: wordOf(8, 'tiga'), node: <>x = 10 + 20 = 30 cm</>, hl: true},
        ]}
      />
    </AbsoluteFill>
  );
};
