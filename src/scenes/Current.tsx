import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {Vec} from '../components/chem';
import {Board, Ion, Plan, Steps, slot} from '../components/elec';
import {Wire3D, integ} from '../components/flowwire';
import {Frac, Label, Stage, Sup} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// 13.1 Arus listrik. Kawat: elektron diam lalu hanyut (ke kiri; arus konvensional ke kanan); penampang dengan
// penghitung muatan: I = ΔQ/Δt, 1 A = 1 C/s ≈ 6,2×10¹⁸ e/s; 1 mol e = 96 485 C → 27 jam pada 1 A. Larutan: kation
// searah arus, anion berlawanan. Contoh: baterai 3000 mA·h = 3,000 A × 3600 s = 10 800 C → 0,112 mol e⁻.

const ten = (e: number | string) => (
  <>
    10<Sup>{e}</Sup>
  </>
);
const mod = (x: number, m: number) => ((x % m) + m) % m;

export const Current: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  // A: kawat
  const wIn = ramp(t, -0.2, 0.9);
  const fa = cue(0) + 1.2;
  const fb = cue(0) + 3.4;
  const dist = -70 * integ(t, fa, fb); // elektron ke kiri
  const flowing = ramp(t, fa, fb);
  const up = ramp(t, cue(4) - 0.4, cue(4) + 1.0, EASE_IN_OUT); // kawat naik saat larutan muncul
  const wy = mix(400, 225, up);
  const wS = mix(1, 0.78, up);
  const sec = ramp(t, wordOf(1, 'penampang') - 0.2, wordOf(1, 'penampang') + 0.6);
  const crossed = Math.floor(Math.max(0, -dist) / 30);
  const arrow = ramp(t, wordOf(3, 'perjanjian') - 0.2, wordOf(3, 'perjanjian') + 0.7);
  const eArrow = ramp(t, wordOf(3, 'elektron') - 0.2, wordOf(3, 'elektron') + 0.7);

  // jam: 1 mol elektron pada 1 A = 26,8 jam
  const clockIn = ramp(t, wordOf(2, 'Satu', 1) - 0.3, wordOf(2, 'Satu', 1) + 0.5) * (1 - up);
  const hours = 26.8 * ramp(t, wordOf(2, 'Satu', 1) + 0.2, wordOf(2, 'jam') + 0.6, EASE_IN_OUT);

  // B: larutan antara dua elektrode
  const cell = ramp(t, cue(4) - 0.1, cue(4) + 1.0);
  const ionDist = 46 * integ(t, cue(4) + 0.6, cue(4) + 2.4);
  const CX0 = 150;
  const CX1 = mix(1100, 700, ramp(t, cue(5) - 0.3, cue(5) + 1.0, EASE_IN_OUT));
  const CY0 = 420;
  const CY1 = 800;

  // C: baterai ponsel
  const bat = ramp(t, cue(5) - 0.1, cue(5) + 0.9);
  const charge = 0.35 + 0.6 * ramp(t, wordOf(5, 'Ubah'), wordOf(5, 'satu') + 0.6, EASE_IN_OUT);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* kawat + penampang */}
        <g transform={`translate(640 ${wy}) scale(${wS}) translate(-640 0)`} opacity={wIn}>
          {/* muatan statis di sekitar kawat (memudar saat mengalir) */}
          {Array.from({length: 14}, (_, k) => (
            <circle key={k} cx={180 + k * 70 + 8 * Math.sin(t + k)} cy={(k % 2 ? -1 : 1) * (120 + 20 * Math.sin(k))} r={7} fill={k % 3 ? C.pot : C.heat} opacity={0.5 * (1 - flowing)} />
          ))}
          <Wire3D x0={140} x1={1140} y={0} dist={dist} t={t} />
          {/* penampang dan penghitung */}
          <g opacity={sec}>
            <ellipse cx={640} cy={0} rx={22} ry={48} fill={C.cyan} opacity={0.18} stroke={C.cyan} strokeWidth={3} />
            <line x1={640} y1={-52} x2={640} y2={-136} stroke={C.cyan} strokeWidth={2} strokeDasharray="4 5" />
            <rect x={540} y={-186} width={200} height={50} rx={25} fill="rgba(10,16,36,0.9)" stroke={C.cyan} strokeWidth={2} />
            <text x={640} y={-160} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontSize={26} fill={C.cyan}>
              {`ΔQ: ${crossed} e`}
            </text>
          </g>
          {/* arah arus vs elektron */}
          <Vec x1={430} y1={78} x2={850} y2={78} color={C.cyan} w={8} head={20} op={arrow} />
          <Label x={640} y={112} size={26} color={C.cyan} opacity={arrow}>arah arus I (muatan +)</Label>
          <Vec x1={1000} y1={-78} x2={760} y2={-78} color={C.pot} w={5} head={15} op={eArrow} />
          <Label x={1012} y={-78} size={24} color={C.pot} anchor="start" opacity={eArrow}>elektron</Label>
        </g>

        {/* amperemeter: jarum naik saat arus mengalir */}
        <g opacity={wIn * (1 - up)} transform="translate(900 720)">
          <path d="M-120,0 A120,120 0 0 1 120,0" fill="rgba(10,16,36,0.85)" stroke={C.cyan} strokeWidth={4} />
          {Array.from({length: 11}, (_, k) => {
            const a = Math.PI + (k / 10) * Math.PI;
            return <line key={k} x1={104 * Math.cos(a)} y1={104 * Math.sin(a)} x2={(k % 5 ? 94 : 86) * Math.cos(a)} y2={(k % 5 ? 94 : 86) * Math.sin(a)} stroke={C.cyan} strokeWidth={k % 5 ? 2 : 3.5} />;
          })}
          {(() => {
            const a = Math.PI + (0.04 + 0.46 * flowing + 0.01 * Math.sin(t * 3) * flowing) * Math.PI; // 1 A di tengah skala 0–2 A
            return <line x1={0} y1={0} x2={88 * Math.cos(a)} y2={88 * Math.sin(a)} stroke={C.gold} strokeWidth={5} strokeLinecap="round" />;
          })()}
          <circle r={9} fill={C.gold} />
          <Label x={-104} y={26} size={20} color={C.muted} font="mono">0</Label>
          <Label x={0} y={-130} size={20} color={C.muted} font="mono">1</Label>
          <Label x={104} y={26} size={20} color={C.muted} font="mono">2</Label>
          <Label x={0} y={40} size={30} color={C.cyan} font="head">A</Label>
          <Label x={0} y={80} size={24} color={C.ink} font="mono" opacity={flowing}>I = 1 A</Label>
        </g>

        {/* jam: 27 jam untuk 1 mol elektron */}
        <g opacity={clockIn} transform="translate(300 680)">
          <circle r={86} fill="rgba(10,16,36,0.85)" stroke={C.gold} strokeWidth={4} />
          {Array.from({length: 12}, (_, k) => (
            <line key={k} x1={74 * Math.sin((k * Math.PI) / 6)} y1={-74 * Math.cos((k * Math.PI) / 6)} x2={64 * Math.sin((k * Math.PI) / 6)} y2={-64 * Math.cos((k * Math.PI) / 6)} stroke={C.gold} strokeWidth={3} />
          ))}
          <line x1={0} y1={0} x2={50 * Math.sin((hours * Math.PI) / 6)} y2={-50 * Math.cos((hours * Math.PI) / 6)} stroke={C.ink} strokeWidth={6} strokeLinecap="round" />
          <circle r={7} fill={C.gold} />
          <Label x={130} y={-20} size={34} color={C.gold} anchor="start" font="mono">{`${Math.round(hours)} jam`}</Label>
          <Label x={130} y={24} size={22} color={C.muted} anchor="start">1 mol elektron pada 1 A</Label>
        </g>

        {/* larutan elektrolit */}
        <g opacity={cell}>
          <rect x={CX0} y={CY0} width={CX1 - CX0} height={CY1 - CY0} rx={22} fill="rgba(58,168,255,0.12)" stroke="#c8d3f0" strokeWidth={4} />
          <rect x={CX0 + 24} y={CY0 - 30} width={22} height={CY1 - CY0} rx={6} fill={C.heat} />
          <rect x={CX1 - 46} y={CY0 - 30} width={22} height={CY1 - CY0} rx={6} fill={C.pot} />
          <Label x={CX0 + 35} y={CY0 - 56} size={30} color={C.heat}>+</Label>
          <Label x={CX1 - 35} y={CY0 - 56} size={30} color={C.pot}>−</Label>
          {Array.from({length: 18}, (_, k) => {
            const kat = k % 2 === 0;
            const L = CX1 - CX0 - 110;
            const base = (k / 18) * L * 1.7;
            const x = CX0 + 60 + mod(base + (kat ? ionDist : -ionDist), L);
            const y = CY0 + 50 + ((k * 61) % (CY1 - CY0 - 100)) + 10 * Math.sin(t * 1.5 + k);
            const fade = Math.min(1, (x - CX0 - 60) / 40, (CX0 + 60 + L - x) / 40);
            return <Ion key={k} x={x} y={y} r={kat ? 15 : 20} label={kat ? '+' : '−'} color={kat ? C.work : C.spr} t={t} op={Math.max(0, fade)} />;
          })}
          <Vec x1={(CX0 + CX1) / 2 - 120} y1={CY1 + 40} x2={(CX0 + CX1) / 2 + 120} y2={CY1 + 40} color={C.cyan} w={7} head={18} op={ramp(t, wordOf(4, 'keduanya') - 0.2, wordOf(4, 'keduanya') + 0.6)} />
          <Label x={(CX0 + CX1) / 2} y={CY1 + 76} size={24} color={C.cyan} opacity={ramp(t, wordOf(4, 'keduanya') - 0.2, wordOf(4, 'keduanya') + 0.6)}>
            arus: satu arah
          </Label>
        </g>

        {/* baterai ponsel */}
        <g opacity={bat} transform="translate(930 600)">
          <rect x={-90} y={-170} width={180} height={320} rx={26} fill="rgba(10,16,36,0.9)" stroke={C.ink} strokeWidth={4} />
          <rect x={-34} y={-188} width={68} height={20} rx={6} fill={C.ink} />
          <rect x={-70} y={130 - 280 * charge} width={140} height={280 * charge} rx={14} fill={C.work} opacity={0.75} />
          <text x={0} y={-10} textAnchor="middle" fontFamily={FONT.head} fontWeight={700} fontSize={34} fill="#fff" style={{paintOrder: 'stroke', stroke: 'rgba(7,11,24,0.9)', strokeWidth: 6}}>
            3000
          </text>
          <text x={0} y={30} textAnchor="middle" fontFamily={FONT.head} fontWeight={600} fontSize={26} fill="#fff" style={{paintOrder: 'stroke', stroke: 'rgba(7,11,24,0.9)', strokeWidth: 5}}>
            mA·h
          </text>
        </g>
      </Stage>

      <Steps
        x={1490}
        y={270}
        t={t}
        op={slot(t, 0.3, cue(5) + 0.1)}
        accent={C.cyan}
        title="Arus listrik"
        size={27}
        rows={[
          {at: wordOf(1, 'penampang'), label: 'definisi', node: <>I = <Frac n="ΔQ" d="Δt" /></>},
          {at: wordOf(1, 'ampere'), label: 'satuan', node: <>1 A = 1 C/s</>},
          {at: wordOf(2, 'enam'), label: '1 A', node: <>≈ 6,2 × {ten(18)} elektron/s</>},
          {at: wordOf(2, 'jam'), label: '1 mol e⁻', node: <>96 485 C → 96 485 s ≈ 27 jam</>, hl: true},
        ]}
      />
      <Board
        t={t}
        op={slot(t, 0.3, cue(5) + 0.1)}
        y={690}
        title="Arah arus"
        accent={C.cyan}
        items={[
          {at: wordOf(3, 'perjanjian'), node: <>arah arus = arah gerak muatan +</>, color: C.cyan},
          {at: wordOf(3, 'berlawanan'), node: <>logam: elektron bergerak berlawanan</>, color: C.pot},
          {at: wordOf(4, 'positif'), node: <>larutan: kation searah arus</>, color: C.work},
          {at: wordOf(4, 'negatif'), node: <>anion berlawanan, muatannya juga lawan</>, color: C.spr},
          {at: wordOf(4, 'keduanya'), node: <>keduanya menyumbang arus searah</>, color: C.gold},
        ]}
      />
      <Stage>
        <Plan
          t={t}
          op={ramp(t, cue(5) - 0.1, cue(5) + 0.6)}
          title="PETA BERPIKIR"
          nodes={[
            {id: 'n', label: 'mol elektron', value: '≈ 0,11 mol', x: 1490, y: 190, ask: wordOf(5, 'Berapa'), solve: wordOf(5, 'satu'), w: 230},
            {id: 'Q', label: 'muatan Q (C)', value: '10 800 C', x: 1340, y: 320, ask: wordOf(5, 'dibagi'), solve: wordOf(5, 'sepuluh'), w: 220},
            {id: 'F', label: 'F', value: '96 485 C/mol', x: 1660, y: 320, ask: wordOf(5, 'dibagi') + 0.3, given: true, w: 220},
            {id: 'I', label: 'I (A)', value: '3,000 A', x: 1250, y: 450, ask: wordOf(5, 'Ubah'), solve: wordOf(5, 'ampere', 1), w: 190},
            {id: 't', label: 't (s)', value: '3600 s', x: 1450, y: 450, ask: wordOf(5, 'Ubah') + 0.3, solve: wordOf(5, 'enam'), w: 190},
          ]}
          edges={[
            ['Q', 'n'],
            ['F', 'n'],
            ['I', 'Q'],
            ['t', 'Q'],
          ]}
        />
      </Stage>
      <Steps
        x={1490}
        y={710}
        t={t}
        op={ramp(t, cue(5) - 0.1, cue(5) + 0.6)}
        accent={C.gold}
        size={27}
        rows={[
          {at: wordOf(5, 'Ubah'), label: 'satuan', node: <>3000 mA·h = 3,000 A × 1 h</>},
          {at: wordOf(5, 'enam'), label: 'satuan', node: <>1 h = 3600 s</>},
          {at: wordOf(5, 'sepuluh'), label: 'muatan', node: <>Q = 3,000 × 3600 = 10 800 C</>},
          {at: wordOf(5, 'satu'), label: 'mol', node: <>n = <Frac n="10 800 C" d="96 485 C/mol" /> ≈ 0,11 mol</>, hl: true},
        ]}
      />
    </AbsoluteFill>
  );
};
