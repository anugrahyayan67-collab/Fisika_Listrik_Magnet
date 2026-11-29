import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp, rand} from '../anim';
import {WaterMol} from '../components/chem';
import {Head, Ion} from '../components/elec';
import {Label, Stage} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// Pembuka: teka-teki garam larut. Kristal NaCl 3D berputar (801 °C), butir jatuh ke gelas dan larut; zoom ke ion yang
// lepas dan dipeluk air; tanda tanya besar + panah gaya antarion menyusut; zoom keluar bertingkat atom → molekul →
// kristal → larutan dengan panah gaya kuning; angka "78,5" samar muncul lalu memudar (dijawab di adegan solvent).

const mod = (x: number, m: number) => ((x % m) + m) % m;

/** Kubus kisi 3×3×3 NaCl berputar (proyeksi sederhana, diurutkan menurut kedalaman). */
const Cube: React.FC<{cx: number; cy: number; a: number; t: number; jitter: number; spread?: number; op?: number}> = ({cx, cy, a, t, jitter, spread = 0, op = 1}) => {
  // berayun di sudut miring (tidak pernah tepat menghadap sisi kubus)
  const yaw = 0.62 + 0.24 * Math.sin(t * 0.35);
  const pitch = 0.5 + 0.06 * Math.sin(t * 0.4);
  const P: {x: number; y: number; z: number; na: boolean; k: number}[] = [];
  let k = 0;
  for (let i = -1; i <= 1; i++)
    for (let j = -1; j <= 1; j++)
      for (let l = -1; l <= 1; l++) {
        const s = 1 + spread * (1 + rand(k));
        const x0 = i * s + 0.04 * jitter * Math.sin(t * 9 + k);
        const y0 = j * s + 0.04 * jitter * Math.cos(t * 8 + k * 1.3);
        const z0 = l * s;
        const x1 = x0 * Math.cos(yaw) + z0 * Math.sin(yaw);
        const z1 = -x0 * Math.sin(yaw) + z0 * Math.cos(yaw);
        const y1 = y0 * Math.cos(pitch) - z1 * Math.sin(pitch);
        const z2 = y0 * Math.sin(pitch) + z1 * Math.cos(pitch);
        P.push({x: cx + x1 * a, y: cy + y1 * a, z: z2, na: (i + j + l + 3) % 2 === 1, k});
        k++;
      }
  return (
    <g opacity={op}>
      {[...P]
        .sort((p, q) => q.z - p.z)
        .map((p) => {
          const f = 6 / (6 + p.z);
          return <Ion key={p.k} x={p.x} y={p.y} r={(p.na ? 0.2 : 0.29) * a * f} label="" color={p.na ? C.work : C.spr} t={t} />;
        })}
    </g>
  );
};

export const Hook: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  const sA = ramp(t, -0.4, 1.2) * (1 - ramp(t, cue(1) - 0.3, cue(1) + 0.6));
  const thermo = ramp(t, wordOf(0, 'delapan') - 0.3, wordOf(0, 'delapan') + 0.8);
  const fall = ramp(t, cue(1) + 0.2, cue(1) + 1.6, EASE_IN_OUT);
  const dissolve = ramp(t, wordOf(1, 'lenyap') - 0.6, wordOf(1, 'lenyap') + 2.2, EASE_IN_OUT);
  const sB = ramp(t, cue(1) - 0.2, cue(1) + 0.7) * (1 - ramp(t, cue(3) - 0.3, cue(3) + 0.6));
  const qm = ramp(t, wordOf(2, 'Lalu') - 0.3, wordOf(2, 'Lalu') + 0.8);
  const shrink = ramp(t, wordOf(2, 'lemah') - 0.6, wordOf(2, 'lemah') + 0.8, EASE_IN_OUT);
  const sC = ramp(t, cue(3) - 0.2, cue(3) + 0.8) * (1 - ramp(t, cue(4) - 0.3, cue(4) + 0.6));
  const zoom = ramp(t, cue(3) + 0.4, wordOf(3, 'molekul', 1) + 0.8, EASE_IN_OUT);
  const sD = ramp(t, cue(4) - 0.2, cue(4) + 0.8);
  const num = ramp(t, wordOf(4, 'bilangan') - 0.4, wordOf(4, 'bilangan') + 0.6) * (1 - ramp(t, dur - 2.2, dur - 1.0));

  // gelas
  const GX = 960;
  const GY0 = 470;
  const GY1 = 860;
  const GW = 260;
  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* A: kristal garam yang keras */}
        <g opacity={sA}>
          <Cube cx={820} cy={500} a={120} t={t} jitter={1} />
          <Label x={820} y={790} size={30} color={C.ink}>NaCl: kisi ion yang keras</Label>
          <g opacity={thermo} transform="translate(1260 500)">
            <rect x={-18} y={-220} width={36} height={360} rx={18} fill="rgba(255,255,255,0.08)" stroke="#c8d3f0" strokeWidth={3} />
            <rect x={-10} y={-212 + 344 * (1 - 0.9 * thermo)} width={20} height={344 * 0.9 * thermo} rx={10} fill={C.heat} />
            <circle cx={0} cy={160} r={34} fill={C.heat} stroke="#c8d3f0" strokeWidth={3} />
            <Label x={50} y={-200} size={34} color={C.heat} anchor="start" font="mono">801 °C</Label>
            <Label x={50} y={-160} size={22} color={C.muted} anchor="start">titik leleh</Label>
          </g>
        </g>

        {/* B: gelas air, butir garam larut */}
        <g opacity={sB}>
          <path d={`M${GX - GW},${GY0} L${GX - GW},${GY1 - 20} Q${GX - GW},${GY1} ${GX - GW + 20},${GY1} L${GX + GW - 20},${GY1} Q${GX + GW},${GY1} ${GX + GW},${GY1 - 20} L${GX + GW},${GY0}`} fill="none" stroke="#c8d3f0" strokeWidth={5} />
          <path d={`M${GX - GW + 6},${GY0 + 70 + 6 * Math.sin(t * 1.4)} Q${GX},${GY0 + 60 + 6 * Math.sin(t * 1.4 + 1)} ${GX + GW - 6},${GY0 + 70 + 6 * Math.sin(t * 1.4 + 2)} L${GX + GW - 6},${GY1 - 6} L${GX - GW + 6},${GY1 - 6} Z`} fill="#3aa8ff" opacity={0.2} />
          {/* butir jatuh lalu menyusut */}
          <g transform={`translate(${GX} ${mix(260, GY1 - 70, fall)}) scale(${mix(1, 0.05, dissolve)})`} opacity={1 - dissolve * 0.9}>
            <rect x={-30} y={-30} width={60} height={60} rx={6} fill="#f2f4fa" transform={`rotate(${20 + t * 30})`} />
          </g>
          {/* ion terlepas menyebar, dipeluk air */}
          {Array.from({length: 12}, (_, k) => {
            const na = k % 2 === 0;
            const x = GX + (rand(k * 3) - 0.5) * 2 * (GW - 50) * dissolve + 8 * Math.sin(t + k);
            const y = mix(GY1 - 70, GY0 + 120 + rand(k * 7) * (GY1 - GY0 - 170), dissolve) + 6 * Math.cos(t * 1.2 + k);
            return (
              <g key={k} opacity={dissolve}>
                {Array.from({length: 3}, (_, q) => {
                  const b = (q / 3) * Math.PI * 2 + t * 0.4;
                  return <WaterMol key={q} x={x + 30 * Math.cos(b)} y={y + 30 * Math.sin(b)} ang={na ? b : b + Math.PI} s={0.2} />;
                })}
                <Ion x={x} y={y} r={na ? 9 : 13} label="" color={na ? C.work : C.spr} t={t} />
              </g>
            );
          })}
          {/* tanda tanya + panah gaya antarion yang menyusut */}
          <g opacity={qm}>
            <text x={GX} y={400} textAnchor="middle" fontFamily={FONT.head} fontWeight={700} fontSize={150} fill={C.gold} opacity={0.85 + 0.15 * Math.sin(t * 3)}>?</text>
            <g transform="translate(1420 620)">
              <Ion x={-90} y={0} r={26} label="Na⁺" color={C.work} t={t} />
              <Ion x={90} y={0} r={34} label="Cl⁻" color={C.spr} t={t} />
              <line x1={-58} y1={0} x2={-58 + mix(50, 8, shrink)} y2={0} stroke={C.force} strokeWidth={6} />
              <Head x={-54 + mix(50, 8, shrink)} y={0} ang={0} color={C.force} s={12} />
              <line x1={50} y1={0} x2={50 - mix(50, 8, shrink)} y2={0} stroke={C.force} strokeWidth={6} />
              <Head x={46 - mix(50, 8, shrink)} y={0} ang={180} color={C.force} s={12} />
              <Label x={0} y={70} size={24} color={C.muted}>tarikan antarion di dalam air</Label>
            </g>
          </g>
          <Label x={GX} y={GY1 + 46} size={26} color={C.muted} opacity={dissolve * (1 - qm)}>tanpa dipanaskan, ion-ion berpisah sendiri</Label>
        </g>

        {/* C: zoom keluar bertingkat: atom → molekul → kristal → larutan */}
        <g opacity={sC}>
          {[
            {l: 'atom', c: C.pot},
            {l: 'molekul', c: C.cyan},
            {l: 'kristal', c: C.spr},
            {l: 'larutan', c: C.work},
          ].map((b, k) => {
            const on = ramp(t, cue(3) + 0.3 + k * 1.1, cue(3) + 0.9 + k * 1.1);
            const x = 300 + k * 440;
            return (
              <g key={b.l} opacity={on} transform={`translate(${x} 520) scale(${mix(0.7, 1, on)})`}>
                <circle r={150} fill="rgba(10,16,36,0.8)" stroke={b.c} strokeWidth={3} />
                {k === 0 ? (
                  <g>
                    <circle r={16} fill={C.heat} />
                    <ellipse rx={90} ry={34} fill="none" stroke={C.pot} strokeWidth={2} transform={`rotate(${t * 20})`} />
                    <circle cx={90 * Math.cos(t * 2)} cy={34 * Math.sin(t * 2)} r={9} fill={C.pot} transform={`rotate(${t * 20})`} />
                    <line x1={60} y1={0} x2={22} y2={0} stroke={C.force} strokeWidth={4} transform={`rotate(${t * 20 + (t * 2 * 180) / Math.PI})`} />
                  </g>
                ) : k === 1 ? (
                  <WaterMol x={0} y={-10} ang={Math.PI / 2 + 0.1 * Math.sin(t)} s={1} />
                ) : k === 2 ? (
                  <Cube cx={0} cy={0} a={52} t={t} jitter={1} />
                ) : (
                  <g>
                    {Array.from({length: 7}, (_, q) => (
                      <Ion key={q} x={80 * Math.cos(q + t * 0.3)} y={70 * Math.sin(q * 1.7 + t * 0.4)} r={q % 2 ? 12 : 9} label="" color={q % 2 ? C.spr : C.work} t={t} />
                    ))}
                  </g>
                )}
                <Label x={0} y={190} size={28} color={b.c}>{b.l}</Label>
              </g>
            );
          })}
          <Label x={960} y={240} size={34} color={C.force} opacity={zoom}>semuanya gaya listrik</Label>
        </g>

        {/* D: kristal → larutan, dengan pembagi misterius yang samar menjadi 78,5 */}
        <g opacity={sD}>
          <Cube cx={520} cy={500} a={80} t={t} jitter={1} />
          <Label x={520} y={720} size={28} color={C.spr}>kristal: tarikan kuat</Label>
          <g transform="translate(1400 500)">
            <circle r={170} fill="rgba(58,168,255,0.12)" stroke="#c8d3f0" strokeWidth={3} />
            {Array.from({length: 10}, (_, q) => (
              <Ion key={q} x={110 * Math.cos(q * 0.63 + t * 0.25) * (0.4 + 0.6 * rand(q))} y={110 * Math.sin(q * 1.1 + t * 0.3) * (0.4 + 0.6 * rand(q + 9))} r={q % 2 ? 14 : 10} label="" color={q % 2 ? C.spr : C.work} t={t} />
            ))}
          </g>
          <Label x={1400} y={720} size={28} color={C.cyan}>larutan: tarikan lemah</Label>
          <path d="M690,500 L1180,500" stroke={C.force} strokeWidth={5} strokeDasharray="14 10" strokeDashoffset={-t * 40} />
          <Head x={1196} y={500} ang={0} color={C.force} s={16} />
          <g transform="translate(940 430)">
            <rect x={-120} y={-52} width={240} height={104} rx={24} fill="rgba(10,16,36,0.92)" stroke={C.gold} strokeWidth={3} />
            <text x={0} y={2} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.serif} fontStyle="italic" fontWeight={600} fontSize={64} fill={C.gold} opacity={1 - 0.6 * num}>÷ ?</text>
            <text x={0} y={2} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.serif} fontStyle="italic" fontWeight={600} fontSize={64} fill={C.cyan} opacity={0.35 * num}>78,5</text>
          </g>
          <Label x={940} y={560} size={24} color={C.muted}>gaya listrik dibagi satu bilangan</Label>
        </g>
      </Stage>
    </AbsoluteFill>
  );
};

void mod;
