import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {BatterySym, Board, Charge as Pt, Flow, Head, Ion, Steps, Wire, slot, type P} from '../components/elec';
import {Frac, Label, Stage, Sup} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// 12.7 Kapasitor: pelat sejajar + baterai, elektron mengalir lewat kabel hingga pelat ±Q; C = Q/V (F = C/V);
// C = ε₀A/d: pelat melebar → muatan bertambah, celah menyempit → muatan bertambah; Contoh 12.34 (100 cm², 1 mm →
// 89 pF, 1,1 nC pada 12 V; ubah satuan dulu); membran sel sebagai kapasitor (lapisan lemak 3 nm, 70 mV).

const ten = (e: number | string) => (
  <>
    10<Sup>{e}</Sup>
  </>
);

export const Capacitor: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const sA = slot(t, -0.2, cue(5) + 0.1);
  const sB = ramp(t, cue(5) - 0.1, cue(5) + 0.6);

  const charge = ramp(t, cue(0) + 1.5, cue(0) + 5);
  const wide = ramp(t, wordOf(3, 'luas') - 0.3, wordOf(3, 'luas') + 1.2, EASE_IN_OUT) * (1 - ramp(t, cue(4) - 0.4, cue(4) + 0.4));
  const narrow = ramp(t, wordOf(3, 'sempit') - 0.3, wordOf(3, 'sempit') + 1.2, EASE_IN_OUT) * (1 - ramp(t, cue(4) - 0.4, cue(4) + 0.4));
  const half = mix(150, 220, wide); // setengah lebar pelat
  const gap = mix(230, 140, narrow);
  const cx = 600;
  const yTop = 470 - gap / 2;
  const yBot = 470 + gap / 2;
  const nQ = Math.round((8 + 5 * wide + 5 * narrow) * charge);
  const flowOn = 0.25 + 0.75 * Math.min(1, charge / 0.06) * Math.min(1, (1 - charge) / 0.06);
  const topWire: P[] = [[cx, yTop - 14], [cx, 200], [200, 200], [200, 400]];
  const botWire: P[] = [[200, 540], [200, 760], [cx, 760], [cx, yBot + 14]];

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <g opacity={sA}>
          <Wire pts={topWire} />
          <Wire pts={botWire} />
          <BatterySym x={200} y={470} rot={90} label="12 V" />
          {/* elektron: dari pelat atas ke baterai (+), dari baterai (−) ke pelat bawah */}
          <Flow pts={topWire} dist={t * 60} color={C.pot} op={flowOn} gap={46} />
          <Flow pts={botWire} dist={t * 60} color={C.pot} op={flowOn} gap={46} />
          {/* pelat */}
          <rect x={cx - half} y={yTop - 16} width={half * 2} height={16} rx={5} fill={C.heat} opacity={0.9} />
          <rect x={cx - half} y={yBot} width={half * 2} height={16} rx={5} fill={C.pot} opacity={0.9} />
          {Array.from({length: nQ}, (_, k) => {
            const x = cx - half + ((k + 0.5) * half * 2) / Math.max(nQ, 1);
            return (
              <g key={k}>
                <Pt x={x} y={yTop - 34} r={10} sign={1} t={t} glow={false} />
                <Pt x={x} y={yBot + 34} r={10} sign={-1} t={t} glow={false} />
              </g>
            );
          })}
          {/* medan di celah */}
          {Array.from({length: 7}, (_, k) => {
            const x = cx - half + ((k + 0.5) * half * 2) / 7;
            const ph = (((t * 0.4 + k * 0.17) % 1) + 1) % 1;
            return (
              <g key={`f${k}`} opacity={charge}>
                <line x1={x} y1={yTop + 6} x2={x} y2={yBot - 6} stroke={C.force} strokeOpacity={0.55} strokeWidth={2.4} />
                <Head x={x} y={470 + 10} ang={90} color={C.force} s={8} />
                <circle cx={x} cy={yTop + 8 + (gap - 16) * ph} r={3.5} fill="#fff" opacity={0.7 * Math.min(1, ph * 6) * (1 - ph)} />
              </g>
            );
          })}
          <Label x={cx + half + 30} y={yTop - 30} size={30} color={C.heat} font="serif" italic anchor="start">+Q</Label>
          <Label x={cx + half + 30} y={yBot + 40} size={30} color={C.pot} font="serif" italic anchor="start">−Q</Label>
          {/* penanda A dan d */}
          <g opacity={ramp(t, cue(2), cue(2) + 0.6)}>
            <line x1={cx - half} y1={yBot + 90} x2={cx + half} y2={yBot + 90} stroke={C.gold} strokeWidth={2.5} />
            <Label x={cx} y={yBot + 120} size={28} color={C.gold} font="serif" italic>A</Label>
            <line x1={cx + half + 110} y1={yTop} x2={cx + half + 110} y2={yBot} stroke={C.gold} strokeWidth={2.5} />
            <Label x={cx + half + 140} y={470} size={28} color={C.gold} font="serif" italic>d</Label>
          </g>
        </g>

        {/* B: membran sel */}
        <g opacity={sB}>
          <rect x={120} y={430} width={980} height={110} fill="#d9a35b" opacity={0.18} />
          {Array.from({length: 26}, (_, k) => {
            const x = 140 + k * 37;
            return (
              <g key={k}>
                <circle cx={x} cy={438} r={11} fill="#e6b873" />
                <line x1={x} y1={448} x2={x + 2 * Math.sin(t * 2 + k)} y2={482} stroke="#e6b873" strokeWidth={3} />
                <circle cx={x} cy={532} r={11} fill="#e6b873" />
                <line x1={x} y1={522} x2={x - 2 * Math.sin(t * 2 + k)} y2={488} stroke="#e6b873" strokeWidth={3} />
              </g>
            );
          })}
          <Label x={1110} y={485} size={22} color="#e6b873" anchor="start" font="mono">3 nm</Label>
          {Array.from({length: 12}, (_, k) => (
            <Ion key={`o${k}`} x={160 + k * 80 + 10 * Math.sin(t + k)} y={380 + 8 * Math.cos(t * 1.3 + k)} r={16} label="+" color={C.work} t={t} />
          ))}
          {Array.from({length: 12}, (_, k) => (
            <Ion key={`i${k}`} x={200 + k * 80 + 10 * Math.sin(t * 1.1 + k)} y={590 + 8 * Math.cos(t * 1.2 + k)} r={18} label="−" color={C.spr} t={t} />
          ))}
          <Label x={610} y={300} size={28} color={C.work}>luar sel (+)</Label>
          <Label x={610} y={680} size={28} color={C.spr}>dalam sel (−)</Label>
          <Label x={610} y={760} size={30} color={C.gold} font="mono" opacity={ramp(t, cue(6) - 0.2, cue(6) + 0.6)}>
            ΔV = 70 mV · ≈ 4,9 juta ion per sisi
          </Label>
        </g>
      </Stage>

      <Board
        t={t}
        op={slot(t, 0.3, cue(4) + 0.1)}
        title="Catatan: kapasitor"
        accent={C.gold}
        items={[
          {at: wordOf(0, 'isolator'), node: <>dua penghantar dipisah isolator</>, color: C.gold},
          {at: wordOf(0, 'Elektron'), node: <>elektron pindah lewat kabel → ±Q</>, color: C.pot},
          {at: wordOf(1, 'Kapasitansi'), node: <>C = Q / V &nbsp;(1 F = 1 C/V)</>, color: C.gold},
          {at: wordOf(2, 'epsilon'), node: <>pelat sejajar: C = ε₀ A / d</>, color: C.spr},
          {at: wordOf(3, 'luas'), node: <>A besar → muatan lebih banyak</>, color: C.heat},
          {at: wordOf(3, 'sempit'), node: <>d kecil → muatan lebih banyak</>, color: C.pot},
        ]}
      />
      <Steps
        x={1490}
        y={480}
        t={t}
        op={slot(t, cue(4) - 0.1, cue(5) + 0.1)}
        accent={C.gold}
        title="Contoh: kapasitor pelat"
        size={31}
        rows={[
          {at: wordOf(4, 'Ubah'), label: 'luas', node: <>A = 100 cm² = 0,010 m²</>},
          {at: wordOf(4, 'Ubah') + 0.8, label: 'celah', node: <>d = 1 mm = {ten('−3')} m</>},
          {at: wordOf(4, 'Kapasitansinya'), node: <>C = <Frac n={<>(8,85 × {ten('−12')})(0,010)</>} d={<>{ten('−3')}</>} /> ≈ 89 pF</>, hl: true},
          {at: wordOf(4, 'muatannya'), node: <>Q = CV = (89 pF)(12 V) ≈ 1,1 nC</>, hl: true},
        ]}
      />
      <Steps
        x={1490}
        y={480}
        t={t}
        op={sB}
        accent={C.work}
        title="Membran sel sebagai kapasitor"
        size={30}
        rows={[
          {at: cue(5) + 0.4, label: 'per luas', node: <>C/A = <Frac n="ε" d="d" /></>},
          {at: cue(5) + 1.2, label: 'lemak', node: <>d ≈ 3 nm,&nbsp; ε ≈ 3ε₀</>},
          {at: cue(6) + 0.2, node: <>Q = C · (70 mV)</>},
          {at: wordOf(6, 'empat'), node: <>≈ 4,9 × {ten(6)} ion tiap sisi</>, hl: true},
          {at: wordOf(6, 'kalium'), node: <>hanya sebagian kecil ion K⁺ sel</>},
        ]}
      />
    </AbsoluteFill>
  );
};
