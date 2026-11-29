import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {PARTS} from '../components/ChapterHeading';
import {Label, Stage} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Peta video: tujuh pulau (warna PARTS) dihubungkan jalur berkelok. Baris 0: pulau 1–3 menyala (listrik statis),
// baris 1: pulau 4, baris 2: pulau 5–7 (listrik dinamis), baris 3: pena menggambar jalur, kamera mendekat ke pulau 1.

const ISL: {x: number; y: number; icon: string; sub: string}[] = [
  {x: 230, y: 330, icon: '+ −', sub: 'muatan & Coulomb'},
  {x: 520, y: 610, icon: 'E', sub: 'medan & Gauss'},
  {x: 800, y: 330, icon: 'V', sub: 'potensial & kapasitor'},
  {x: 1080, y: 610, icon: 'H₂O', sub: 'molekul & larutan'},
  {x: 1360, y: 330, icon: 'I', sub: 'arus & hambatan'},
  {x: 1640, y: 610, icon: 'Σ', sub: 'rangkaian'},
  {x: 1640, y: 240, icon: 'e⁻', sub: 'listrik & kimia'},
];

export const Roadmap: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  const lit = (k: number) => {
    if (k < 3) return ramp(t, wordOf(0, ['Coulomb', 'Gauss', 'potensial'][k]) - 0.5, wordOf(0, ['Coulomb', 'Gauss', 'potensial'][k]) + 0.3);
    if (k === 3) return ramp(t, wordOf(1, 'molekul') - 0.4, wordOf(1, 'molekul') + 0.4);
    return ramp(t, wordOf(2, ['arus', 'rangkaian', 'elektrolisis'][k - 4]) - 0.5, wordOf(2, ['arus', 'rangkaian', 'elektrolisis'][k - 4]) + 0.3);
  };
  const statik = ramp(t, wordOf(0, 'statis') - 0.3, wordOf(0, 'statis') + 0.6);
  const dinamik = ramp(t, wordOf(2, 'dinamis') - 0.3, wordOf(2, 'dinamis') + 0.6);
  const pen = ramp(t, cue(3) - 0.2, cue(3) + 3.5, EASE_IN_OUT);
  const fly = ramp(t, wordOf(3, 'muatan') - 0.6, dur - 0.4, EASE_IN_OUT);

  const path = ISL.map((p, i) => {
    if (i === 0) return `M${p.x},${p.y}`;
    const q = ISL[i - 1];
    const mx = (p.x + q.x) / 2;
    return `C${mx},${q.y} ${mx},${p.y} ${p.x},${p.y}`;
  }).join(' ');

  const zs = mix(1.0, 1.8, fly);
  const zx = mix(0, -ISL[0].x * 0.8 + 140, fly);
  const zy = mix(130, -ISL[0].y * 0.8 + 260, fly);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <g transform={`translate(${zx} ${zy}) scale(${zs})`}>
          {/* laut berombak */}
          {Array.from({length: 9}, (_, k) => (
            <path
              key={k}
              d={`M40,${200 + k * 80} ${Array.from({length: 24}, (_, q) => `Q${60 + q * 80},${200 + k * 80 + 10 * Math.sin(t * 0.8 + q + k)} ${100 + q * 80},${200 + k * 80}`).join(' ')}`}
              fill="none"
              stroke="#3aa8ff"
              strokeOpacity={0.07}
              strokeWidth={2}
            />
          ))}
          {/* kelompok statis / dinamis */}
          <g opacity={statik}>
            <rect x={110} y={200} width={830} height={530} rx={60} fill="none" stroke={C.heat} strokeOpacity={0.5} strokeWidth={2.5} strokeDasharray="12 10" />
            <Label x={525} y={180} size={26} color={C.heat}>listrik statis</Label>
          </g>
          <g opacity={dinamik}>
            <rect x={1230} y={130} width={560} height={600} rx={60} fill="none" stroke={C.cyan} strokeOpacity={0.5} strokeWidth={2.5} strokeDasharray="12 10" />
            <Label x={1510} y={110} size={26} color={C.cyan}>listrik dinamis</Label>
          </g>
          {/* jalur */}
          <path d={path} fill="none" stroke={C.muted} strokeOpacity={0.3} strokeWidth={4} strokeDasharray="10 12" />
          <path d={path} fill="none" stroke={C.gold} strokeWidth={5} pathLength={100} strokeDasharray="100 100" strokeDashoffset={100 * (1 - pen)} />
          {/* pulau */}
          {ISL.map((p, k) => {
            const L = lit(k);
            const col = PARTS[k + 1].color;
            const bob = 6 * Math.sin(t * 1.1 + k);
            return (
              <g key={k} transform={`translate(${p.x} ${p.y + bob})`}>
                <ellipse cx={0} cy={58} rx={110} ry={26} fill="#000" opacity={0.25} />
                <ellipse cx={0} cy={30} rx={118} ry={48} fill="#2a3560" stroke={col} strokeOpacity={0.3 + 0.7 * L} strokeWidth={3} />
                <ellipse cx={0} cy={18} rx={96} ry={36} fill={col} opacity={0.12 + 0.3 * L} />
                <circle r={50} fill="#0b1022" stroke={col} strokeWidth={3 + 2 * L} opacity={0.5 + 0.5 * L} />
                <text x={0} y={2} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.serif} fontStyle="italic" fontWeight={700} fontSize={k === 3 ? 30 : 40} fill={col} opacity={0.4 + 0.6 * L}>
                  {p.icon}
                </text>
                <circle cx={-62} cy={-50} r={18} fill={col} opacity={0.4 + 0.6 * L} />
                <text x={-62} y={-49} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.head} fontWeight={700} fontSize={20} fill="#0b1022">{k + 1}</text>
                <Label x={0} y={104} size={24} color={col} opacity={0.35 + 0.65 * L}>{PARTS[k + 1].label}</Label>
              </g>
            );
          })}
        </g>
      </Stage>
    </AbsoluteFill>
  );
};
