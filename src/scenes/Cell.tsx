import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {Steps, slot} from '../components/elec';
import {Frac, Label, Stage, Sup} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// 13.11 Sel elektrokimia yang bekerja. A: grafik V–I: baterai turun dari E_kes, elektrolisis naik dari E_kes (titik
// kerja bergerak). B: tangga tegangan elektrolisis air: 1,23 V (kesetimbangan) + IR + η_akt + η_kons ≈ 2,0 V; efisiensi
// 62 %, sisanya kalor. C: Tafel η = b log(i/i₀): b = 0,12 V, i₀ = 10⁻⁶ A/cm², i = 0,1 A/cm² → 0,60 V. Dua garis Tafel:
// platina i₀ ≈ 10⁻³ vs raksa 10⁻¹² A/cm² (selisih 9 dekade) → katalis menurunkan tegangan lebih.

const ten = (e: number | string) => (
  <>
    10<Sup>{e}</Sup>
  </>
);

export const Cell: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  // A: V–I
  const sA = ramp(t, -0.2, 0.9) * (1 - ramp(t, cue(1) - 0.4, cue(1) + 0.4));
  const bat = ramp(t, wordOf(0, 'baterai') - 0.3, wordOf(0, 'baterai') + 0.8);
  const ely = ramp(t, wordOf(0, 'elektrolisis') - 0.3, wordOf(0, 'elektrolisis') + 0.8);
  const iNow = 0.5 + 0.45 * Math.sin(t * 0.8);
  const AX0 = 200;
  const AX1 = 1080;
  const AY = 520; // E_kes
  const ax = (i: number) => AX0 + i * (AX1 - AX0);
  const batV = (i: number) => AY + 180 * i + 60 * i * i;
  const elyV = (i: number) => AY - 160 * i - 70 * i * i;

  // B: tangga
  const sB = ramp(t, cue(1) - 0.3, cue(1) + 0.7) * (1 - ramp(t, cue(2) - 0.4, cue(2) + 0.4));
  const st = (k: number) => ramp(t, wordOf(1, ['tegangan', 'penurunan', 'aktivasi', 'habis'][k]) - 0.2, wordOf(1, ['tegangan', 'penurunan', 'aktivasi', 'habis'][k]) + 0.6);
  const water = ramp(t, cue(4) - 0.3, cue(4) + 0.8);

  // C: Tafel
  const sC = ramp(t, cue(2) - 0.3, cue(2) + 0.7) * (1 - 0.0);
  const LX0 = 220;
  const LX1 = 1080;
  const LY0 = 820;
  const LY1 = 260;
  const lx = (logi: number) => LX0 + ((logi + 13) / 13) * (LX1 - LX0); // log i: −13..0
  const ly = (eta: number) => LY0 - (eta / 1.6) * (LY0 - LY1);
  const exPt = ramp(t, cue(3) - 0.2, wordOf(3, 'enam') + 0.6, EASE_IN_OUT);
  const two = ramp(t, cue(5) - 0.2, cue(5) + 0.8);
  const iSweep = mix(-6, -1, exPt);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* A: grafik V–I */}
        <g opacity={sA}>
          <line x1={AX0} y1={850} x2={AX1 + 20} y2={850} stroke={C.faint} strokeWidth={2.5} />
          <line x1={AX0} y1={850} x2={AX0} y2={200} stroke={C.faint} strokeWidth={2.5} />
          <Label x={AX1} y={880} size={22} color={C.muted}>arus I</Label>
          <Label x={AX0 + 14} y={210} size={22} color={C.muted} anchor="start">tegangan sel</Label>
          <line x1={AX0} y1={AY} x2={AX1} y2={AY} stroke={C.spr} strokeWidth={2.5} strokeDasharray="8 6" />
          <Label x={AX1} y={AY - 18} size={22} color={C.spr} anchor="end">E (Nernst, tanpa arus)</Label>
          <g opacity={bat}>
            <path d={Array.from({length: 60}, (_, k) => `${k ? 'L' : 'M'}${ax(k / 59).toFixed(1)},${batV(k / 59).toFixed(1)}`).join(' ')} fill="none" stroke={C.work} strokeWidth={4.5} />
            <circle cx={ax(iNow)} cy={batV(iNow)} r={10} fill={C.work} stroke="#0b1022" strokeWidth={3} />
            <Label x={ax(0.75)} y={batV(0.75) + 40} size={24} color={C.work}>baterai: tegangan turun</Label>
          </g>
          <g opacity={ely}>
            <path d={Array.from({length: 60}, (_, k) => `${k ? 'L' : 'M'}${ax(k / 59).toFixed(1)},${elyV(k / 59).toFixed(1)}`).join(' ')} fill="none" stroke={C.heat} strokeWidth={4.5} />
            <circle cx={ax(iNow)} cy={elyV(iNow)} r={10} fill={C.heat} stroke="#0b1022" strokeWidth={3} />
            <Label x={ax(0.7)} y={elyV(0.7) - 30} size={24} color={C.heat}>elektrolisis: butuh lebih</Label>
          </g>
        </g>

        {/* B: tangga tegangan elektrolisis air */}
        <g opacity={sB}>
          {[
            {l: 'kesetimbangan', v: 1.23, c: C.spr},
            {l: 'I R larutan', v: 0.2, c: C.press},
            {l: 'η aktivasi', v: 0.45, c: C.kin},
            {l: 'η konsentrasi', v: 0.12, c: C.gold},
          ].reduce<{acc: number; els: React.ReactNode[]}>(
            (o, b, k) => {
              const y0 = 820 - o.acc * 280;
              const h = b.v * 280 * st(k);
              o.els.push(
                <g key={b.l} opacity={st(k)}>
                  <rect x={420} y={y0 - h} width={260} height={h} rx={6} fill={b.c} opacity={0.8} />
                  <Label x={700} y={y0 - h / 2} size={24} color={b.c} anchor="start">{b.l}</Label>
                  <Label x={400} y={y0 - h / 2} size={22} color={C.ink} anchor="end" font="mono">{`${b.v.toFixed(2).replace('.', ',')} V`}</Label>
                </g>,
              );
              o.acc += b.v;
              return o;
            },
            {acc: 0, els: []},
          ).els}
          <Label x={550} y={860} size={22} color={C.muted}>tegangan yang dipasang = jumlah semuanya</Label>
        </g>

        {/* efisiensi elektrolisis air (baris 4) */}
        <g opacity={water * (1 - ramp(t, cue(5) - 0.3, cue(5) + 0.4))}>
          <Label x={560} y={330} size={22} color={C.muted} anchor="start">elektrolisis air pada 2,0 V</Label>
          <rect x={560} y={350} width={480} height={36} rx={8} fill={C.press} opacity={0.75} />
          <rect x={560} y={350} width={480 * 0.615} height={36} rx={8} fill={C.cyan} opacity={0.9} />
          <text x={560 + 240 * 0.615} y={374} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={700} fontSize={19} fill="#06121f">1,23 V kerja kimia</text>
          <text x={560 + 480 * 0.615 + 92} y={374} textAnchor="middle" fontFamily="JetBrains Mono" fontWeight={700} fontSize={19} fill="#2a0a18">kalor</text>
        </g>

        {/* C: Tafel */}
        <g opacity={sC}>
          <line x1={LX0} y1={LY0} x2={LX1 + 20} y2={LY0} stroke={C.faint} strokeWidth={2.5} />
          <line x1={LX0} y1={LY0} x2={LX0} y2={LY1 - 20} stroke={C.faint} strokeWidth={2.5} />
          <Label x={LX1} y={LY0 + 30} size={22} color={C.muted}>log i (A/cm²)</Label>
          <Label x={LX0 + 14} y={LY1 - 10} size={22} color={C.muted} anchor="start">tegangan lebih η (V)</Label>
          {[-12, -9, -6, -3, 0].map((e) => (
            <Label key={e} x={lx(e)} y={LY0 + 30} size={18} color={C.muted} font="mono" opacity={e === 0 ? 0 : 1}>{String(e).replace('-', '−')}</Label>
          ))}
          {[0, 0.4, 0.8, 1.2].map((v) => (
            <Label key={v} x={LX0 - 12} y={ly(v)} size={18} color={C.muted} font="mono" anchor="end">{v.toFixed(1).replace('.', ',')}</Label>
          ))}
          {/* garis contoh: i₀ = 10⁻⁶ */}
          <g opacity={1 - two * 0.6}>
            <line x1={lx(-6)} y1={ly(0)} x2={lx(0)} y2={ly(0.72)} stroke={C.kin} strokeWidth={4.5} />
            <circle cx={lx(iSweep)} cy={ly(0.12 * (iSweep + 6))} r={10} fill={C.kin} stroke="#0b1022" strokeWidth={3} />
            <g opacity={ramp(t, wordOf(3, 'enam') - 0.2, wordOf(3, 'enam') + 0.5)}>
              <line x1={lx(-1)} y1={LY0} x2={lx(-1)} y2={ly(0.6)} stroke={C.kin} strokeWidth={2} strokeDasharray="5 5" />
              <line x1={LX0} y1={ly(0.6)} x2={lx(-1)} y2={ly(0.6)} stroke={C.kin} strokeWidth={2} strokeDasharray="5 5" />
              <Label x={lx(-1) - 14} y={ly(0.6) - 20} size={24} color={C.kin} anchor="end" font="mono">η = 0,60 V</Label>
            </g>
          </g>
          {/* dua elektrode: platina vs raksa (b = 0,12 V) */}
          <g opacity={two}>
            <line x1={lx(-3)} y1={ly(0)} x2={lx(0)} y2={ly(0.36)} stroke={C.work} strokeWidth={4.5} />
            <line x1={lx(-12)} y1={ly(0)} x2={lx(0)} y2={ly(1.44)} stroke={C.heat} strokeWidth={4.5} />
            <Label x={lx(-0.3)} y={ly(0.36) + 34} size={24} color={C.work} anchor="end">platina: i₀ ≈ 10⁻³</Label>
            <Label x={lx(-1.5)} y={ly(1.26) - 26} size={24} color={C.heat} anchor="end">raksa: i₀ ≈ 10⁻¹²</Label>
            <line x1={lx(-12)} y1={LY0 + 62} x2={lx(-3)} y2={LY0 + 62} stroke={C.gold} strokeWidth={2.5} />
            <Label x={lx(-7.5)} y={LY0 + 84} size={20} color={C.gold}>9 dekade</Label>
          </g>
        </g>
      </Stage>

      <Steps
        x={1490}
        y={290}
        t={t}
        op={slot(t, 0.3, cue(2) + 0.1)}
        accent={C.heat}
        title="Saat arus mengalir"
        size={26}
        rows={[
          {at: wordOf(0, 'Nernst'), label: 'tanpa arus', node: <>E = E<sub>Nernst</sub></>},
          {at: wordOf(0, 'baterai'), label: 'baterai', node: <>V &lt; E</>},
          {at: wordOf(0, 'elektrolisis'), label: 'elektrolisis', node: <>V &gt; E</>},
          {at: wordOf(1, 'tegangan'), label: 'tegangan lebih', node: <>V = E + I R + η<sub>akt</sub> + η<sub>kons</sub></>, hl: true},
        ]}
      />
      <Steps
        x={1490}
        y={690}
        t={t}
        op={ramp(t, cue(2) - 0.1, cue(2) + 0.6)}
        accent={C.kin}
        title="Persamaan Tafel"
        size={26}
        rows={[
          {at: wordOf(2, 'Tafel'), label: 'Tafel', node: <>η = b log <Frac n="i" d={<>i₀</>} /></>},
          {at: cue(3) + 0.3, label: 'data', node: <>b = 0,12 V,&nbsp; i₀ = {ten('−6')},&nbsp; i = 0,1 A/cm²</>},
          {at: wordOf(3, 'enam'), label: 'hasil', node: <>η = 0,12 × log {ten(5)} = 0,60 V</>, hl: true},
          {at: wordOf(4, 'enam'), label: 'air', node: <><Frac n="1,23 V" d="2,0 V" /> ≈ 62 % (sisanya kalor)</>, hl: true},
          {at: wordOf(5, 'menurunkan'), label: 'katalis', node: <>i₀ besar → η kecil</>},
        ]}
      />
    </AbsoluteFill>
  );
};
