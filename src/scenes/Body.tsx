import React from 'react';
import {AbsoluteFill, interpolateColors} from 'remotion';
import {EASE_IN_OUT, ramp} from '../anim';
import {Board, Steps} from '../components/elec';
import {Frac, Label, Stage} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// 13.3 Listrik dan tubuh. Siluet tubuh (tanpa wajah) dengan jalur arus tangan ke tangan melintasi jantung; EKG yang
// normal lalu kacau bila arus besar. Pengukur arus skala log (0,1–1000 mA) dengan zona: terasa ≈ 1 mA, otot kaku
// ≈ 10 mA, irama jantung kacau ≈ puluhan–100 mA. Kulit kering 100 kΩ → 2,2 mA; basah 1500 Ω → 150 mA.

const HX = 330;
const BODY = `M${HX},208 a38,44 0 1 1 0.1,0 Z`;
const TORSO = `M${HX - 70},300 Q${HX},280 ${HX + 70},300 L${HX + 82},520 Q${HX},540 ${HX - 82},520 Z`;
const ARML = `M${HX - 70},310 Q${HX - 150},360 ${HX - 205},300`;
const ARMR = `M${HX + 70},310 Q${HX + 150},360 ${HX + 205},300`;
const LEGL = `M${HX - 40},525 L${HX - 55},740`;
const LEGR = `M${HX + 40},525 L${HX + 55},740`;
const PATH = `M${HX - 205},300 Q${HX - 150},360 ${HX - 70},318 Q${HX - 20},345 ${HX - 12},360 Q${HX + 20},345 ${HX + 70},318 Q${HX + 150},360 ${HX + 205},300`;

// pengukur log
const MX0 = 640;
const MX1 = 1120;
const MY = 640;
const mx = (mA: number) => MX0 + ((Math.log10(mA) + 1) / 4) * (MX1 - MX0);

export const Body: React.FC = () => {
  const {t, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  const sIn = ramp(t, -0.2, 0.9);
  const pathOn = ramp(t, wordOf(0, 'arusnya') - 0.3, wordOf(0, 'arusnya') + 1.0);
  const dry = ramp(t, wordOf(1, 'kering') - 0.3, wordOf(1, 'kering') + 0.6);
  const wet = ramp(t, wordOf(2, 'basah') - 0.3, wordOf(2, 'seratus') + 0.6, EASE_IN_OUT);
  const mA = Math.pow(10, Math.log10(2.2) + (Math.log10(150) - Math.log10(2.2)) * wet);
  const danger = wet;
  const pathCol = interpolateColors(danger, [0, 1], [C.cyan, C.heat]);
  const blink = 0.6 + 0.4 * Math.abs(Math.sin(t * 6 * danger + 0.0));

  // EKG: normal ↔ kacau (silang-pudar dua jejak)
  const ecg = (x: number, chaos: boolean) => {
    if (!chaos) {
      const ph = (((x / 160 - t * 0.9) % 1) + 1) % 1;
      const spike = ph > 0.45 && ph < 0.55 ? Math.sin(((ph - 0.45) / 0.1) * Math.PI * 2) * (ph < 0.5 ? -60 : 20) : 0;
      const pw = Math.exp(-(((ph - 0.25) / 0.05) ** 2)) * -10 + Math.exp(-(((ph - 0.75) / 0.07) ** 2)) * -14;
      return spike + pw;
    }
    return 22 * Math.sin(x / 9 + t * 11) + 14 * Math.sin(x / 5.3 - t * 7) + 8 * Math.sin(x / 3.1 + t * 13);
  };
  const ecgPath = (chaos: boolean) =>
    Array.from({length: 200}, (_, k) => {
      const x = 660 + k * 2.3;
      return `${k ? 'L' : 'M'}${x.toFixed(1)},${(330 + ecg(x, chaos)).toFixed(1)}`;
    }).join(' ');
  const heartBeat = 1 + 0.08 * Math.max(0, Math.sin(t * 5.6)) ** 6 * (1 - danger) + 0.05 * Math.sin(t * 17) * danger;

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <g transform="translate(0 115)">
        {/* sumber 220 V: dua kabel yang dipegang tangan */}
        <g opacity={sIn}>
          <path d={`M${HX - 205},300 L${HX - 205},100 L${HX - 60},80`} fill="none" stroke="#8a96c8" strokeWidth={5} />
          <path d={`M${HX + 205},300 L${HX + 205},100 L${HX + 60},80`} fill="none" stroke="#8a96c8" strokeWidth={5} />
          <rect x={HX - 60} y={60} width={120} height={40} rx={10} fill="#1b2550" stroke={C.gold} strokeWidth={2.5} />
          <text x={HX} y={81} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontSize={22} fill={C.gold}>220 V</text>
        </g>
        {/* siluet tubuh */}
        <g opacity={sIn}>
          <path d={BODY} fill="#2b3766" stroke="#8fa0d8" strokeWidth={3} transform="translate(0 -4)" />
          <path d={TORSO} fill="#2b3766" stroke="#8fa0d8" strokeWidth={3} />
          {[ARML, ARMR].map((d) => (
            <path key={d} d={d} fill="none" stroke="#8fa0d8" strokeWidth={30} strokeLinecap="round" opacity={0.55} />
          ))}
          {[LEGL, LEGR].map((d) => (
            <path key={d} d={d} fill="none" stroke="#8fa0d8" strokeWidth={34} strokeLinecap="round" opacity={0.55} />
          ))}
          {/* jantung */}
          <g transform={`translate(${HX - 14} 372) scale(${1.1 * heartBeat})`}>
            <path d="M0,14 C-26,-4 -18,-26 0,-12 C18,-26 26,-4 0,14 Z" fill={C.heat} opacity={0.9} />
          </g>
          {/* tetes air di tangan (kulit basah) */}
          {[HX - 205, HX + 205].map((x) =>
            [0, 1, 2].map((k) => {
              const ph = (((t * 0.8 + k / 3) % 1) + 1) % 1;
              return <path key={`${x}${k}`} d={`M${x + (k - 1) * 14},${312 + 30 * ph} q-6,10 0,14 q6,-4 0,-14 Z`} fill="#7cc4ff" opacity={wet * Math.sin(Math.PI * ph)} />;
            }),
          )}
        </g>
        {/* jalur arus tangan ke tangan */}
        <g opacity={pathOn}>
          <path d={PATH} fill="none" stroke={pathCol} strokeWidth={14} opacity={0.25 * (0.6 + 0.4 * blink)} />
          <path d={PATH} fill="none" stroke={pathCol} strokeWidth={5} strokeDasharray="14 12" strokeDashoffset={-t * 60 * (1 + 4 * danger)} />
          <Label x={HX} y={762} size={24} color={C.muted}>jalur tangan ke tangan melintasi dada</Label>
        </g>
        </g>

        {/* EKG */}
        <g opacity={sIn}>
          <rect x={640} y={240} width={490} height={180} rx={16} fill="rgba(10,16,36,0.85)" stroke={interpolateColors(danger, [0, 1], [C.work, C.heat])} strokeWidth={2.5} />
          <Label x={660} y={266} size={20} color={C.muted} anchor="start" font="mono">irama jantung (EKG)</Label>
          <path d={ecgPath(false)} fill="none" stroke={C.work} strokeWidth={3} opacity={1 - danger} />
          <path d={ecgPath(true)} fill="none" stroke={C.heat} strokeWidth={3} opacity={danger} />
          <Label x={1110} y={400} size={22} color={C.heat} anchor="end" opacity={danger * blink}>irama kacau!</Label>
        </g>

        {/* pengukur arus (log) */}
        <g opacity={sIn * dry}>
          <Label x={880} y={520} size={24} color={C.muted}>arus yang melewati tubuh (mA)</Label>
          {[
            {a: 0.1, b: 1, c: C.work, l: 'tak terasa'},
            {a: 1, b: 10, c: C.gold, l: 'menyengat'},
            {a: 10, b: 100, c: C.kin, l: 'otot kaku'},
            {a: 100, b: 1000, c: C.heat, l: 'jantung kacau'},
          ].map((z, zi) => (
            <g key={z.l}>
              <rect x={mx(z.a)} y={MY - 16} width={mx(z.b) - mx(z.a)} height={32} fill={z.c} opacity={0.55} />
              <Label x={(mx(z.a) + mx(z.b)) / 2} y={MY + (zi % 2 ? 70 : 44)} size={18} color={z.c}>{z.l}</Label>
            </g>
          ))}
          {[0.1, 1, 10, 100, 1000].map((v) => (
            <Label key={v} x={mx(v)} y={MY - 34} size={18} color={C.muted} font="mono">{String(v).replace('.', ',')}</Label>
          ))}
          <g transform={`translate(${mx(mA)} ${MY})`}>
            <path d="M0,-22 L-12,-44 L12,-44 Z" fill={pathCol} />
            <circle r={14} fill={pathCol} stroke="#0b1022" strokeWidth={3} opacity={0.6 + 0.4 * blink} />
          </g>
          <g transform="translate(880 760)">
            <rect x={-170} y={-36} width={340} height={72} rx={36} fill="rgba(10,16,36,0.92)" stroke={pathCol} strokeWidth={3} />
            <text x={0} y={2} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontSize={32} fill={pathCol}>
              {`I ≈ ${mA < 10 ? mA.toFixed(1).replace('.', ',') : Math.round(mA)} mA`}
            </text>
          </g>
        </g>
      </Stage>

      <Board
        t={t}
        op={1}
        y={250}
        title="Yang berbahaya: arus"
        accent={C.heat}
        items={[
          {at: wordOf(0, 'arusnya'), node: <>arus, bukan tegangan, yang berbahaya</>, color: C.heat},
          {at: wordOf(0, 'puluhan'), node: <>puluhan mA lewat dada: jantung kacau</>, color: C.kin},
        ]}
      />
      <Steps
        x={1490}
        y={640}
        t={t}
        op={1}
        accent={C.cyan}
        title="I = V / R tubuh"
        size={27}
        rows={[
          {at: wordOf(1, 'kering'), label: 'kulit kering', node: <>R ≈ 100 kΩ</>},
          {at: wordOf(1, 'miliampere'), label: 'arus', node: <>I = <Frac n="220 V" d="100 000 Ω" /> ≈ 2,2 mA</>},
          {at: wordOf(2, 'seribu'), label: 'kulit basah', node: <>R ≈ 1500 Ω</>},
          {at: wordOf(2, 'seratus'), label: 'arus', node: <>I = <Frac n="220 V" d="1500 Ω" /> ≈ 150 mA</>, hl: true},
        ]}
      />
    </AbsoluteFill>
  );
};
