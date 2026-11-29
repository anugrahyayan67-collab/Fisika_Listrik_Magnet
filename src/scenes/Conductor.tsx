import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {Board, Charge as Pt, Head, Tag, slot} from '../components/elec';
import {Glow, Label, Stage} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// 12.1 Konduktor & isolator: polarisasi bola logam oleh batang (+), total tetap 0; memuati dengan induksi
// (bumi → elektron masuk, putus dulu baru batang dijauhkan); isolator: elektron terikat hanya bergeser → kertas tertarik.

const BX = 700;
const BY = 470;
const BR = 150;

export const Conductor: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const sA = slot(t, -0.2, cue(5) + 0.1);
  const sB = ramp(t, cue(5) - 0.1, cue(5) + 0.6);

  // batang kaca (+) mendekat dari kiri; menjauh pada baris 4 (setelah bumi diputus)
  const rodIn = ramp(t, 0.3, cue(0) + 2.2, EASE_IN_OUT);
  const rodOut = ramp(t, wordOf(4, 'jauhkan') - 0.1, wordOf(4, 'jauhkan') + 1.4, EASE_IN_OUT);
  const rodX = mix(120, BX - BR - 70 - 330, rodIn) - 380 * rodOut;
  // pergeseran elektron di dalam bola (0 = merata, 1 = menumpuk dekat batang)
  const pol = ramp(t, cue(1) - 0.2, cue(1) + 1.6) * (1 - rodOut);
  // induksi: kawat bumi tersambung, elektron masuk, lalu diputus
  const gnd = ramp(t, wordOf(3, 'Hubungkan') - 0.2, wordOf(3, 'Hubungkan') + 0.5) * (1 - ramp(t, wordOf(4, 'Putuskan'), wordOf(4, 'Putuskan') + 0.5));
  const inflow = ramp(t, wordOf(3, 'mengalir') - 0.2, wordOf(3, 'mengalir') + 2.4);
  const swing = 10 * pol * (1 - rodOut) + 2 * Math.sin(t * 1.7);

  // muatan dalam bola: 10 pasang + (tetap di kisi) & − (bergeser); plus elektron tambahan dari bumi
  const pairs = Array.from({length: 10}, (_, k) => {
    const a = (k / 10) * Math.PI * 2;
    return [Math.cos(a), Math.sin(a)];
  });
  const extra = Math.round(4 * inflow);

  // B: sisir (−) dan molekul kertas yang terpolarisasi
  const comb = ramp(t, cue(6) - 0.4, cue(6) + 1.2, EASE_IN_OUT);
  const pull = ramp(t, cue(7) + 0.2, cue(7) + 2.4, EASE_IN_OUT);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <g opacity={sA}>
          {/* tali gantungan */}
          <g transform={`rotate(${-swing} ${BX} 150)`}>
            <line x1={BX} y1={150} x2={BX} y2={BY - BR} stroke={C.muted} strokeWidth={2} />
            <Glow x={BX} y={BY} r={BR * 2.2} color="cyan" opacity={0.25} />
            <circle cx={BX} cy={BY} r={BR} fill="#3a4672" stroke="#c8cfe6" strokeWidth={4} />
            <ellipse cx={BX - 50} cy={BY - 60} rx={50} ry={24} fill="#fff" opacity={0.13} transform={`rotate(-30 ${BX - 50} ${BY - 60})`} />
            {pairs.map(([cx, cy], k) => {
              const px = BX + 95 * cx;
              const py = BY + 95 * cy;
              // elektron bergeser ke kiri (ke batang); muatan + (ion kisi) tetap
              const ex = mix(px + 22, BX - 110 + 30 * Math.abs(cy), pol) + 3 * Math.sin(t * 4 + k);
              const ey = mix(py + 10, BY + 105 * cy, pol);
              return (
                <g key={k}>
                  <Pt x={px} y={py} r={13} sign={1} t={t} glow={false} op={0.95} />
                  <Pt x={ex} y={ey} r={11} sign={-1} t={t} glow={false} />
                </g>
              );
            })}
            {Array.from({length: extra}, (_, k) => (
              <Pt key={`x${k}`} x={BX + 40 * Math.cos(k * 1.6 + t * 0.6)} y={BY + 40 * Math.sin(k * 1.6 + t * 0.6)} r={11} sign={-1} t={t} glow={false} />
            ))}
          </g>
          <line x1={BX - 80} y1={150} x2={BX + 80} y2={150} stroke={C.faint} strokeWidth={6} strokeLinecap="round" />

          {/* batang kaca (+) */}
          <g transform={`translate(${rodX} 0)`}>
            <rect x={0} y={BY - 30} width={330} height={60} rx={30} fill="#d65a72" opacity={0.9} stroke="#fff" strokeOpacity={0.4} strokeWidth={2} />
            {[60, 130, 200, 270].map((x) => (
              <text key={x} x={x} y={BY + 11} textAnchor="middle" fontFamily="Space Grotesk" fontWeight={700} fontSize={32} fill="#fff">
                +
              </text>
            ))}
          </g>

          {/* kawat bumi */}
          <g opacity={gnd}>
            <path d={`M${BX + BR - 10},${BY + 40} L${BX + 330},${BY + 40} L${BX + 330},${BY + 330}`} fill="none" stroke="#9aa4c4" strokeWidth={4} />
            {[0, 1, 2].map((k) => (
              <line key={k} x1={BX + 330 - 50 + k * 15} y1={BY + 330 + k * 14} x2={BX + 330 + 50 - k * 15} y2={BY + 330 + k * 14} stroke="#9aa4c4" strokeWidth={4} />
            ))}
            {Array.from({length: 5}, (_, k) => {
              const ph = (((t * 0.6 + k / 5) % 1) + 1) % 1;
              const L1 = 290;
              const L2 = 180;
              const s = ph * (L1 + L2);
              const x = s < L1 ? BX + 330 : BX + 330 - (s - L1);
              const y = s < L1 ? BY + 330 - s : BY + 40;
              return <Pt key={k} x={x} y={y} r={9} sign={-1} t={t} glow={false} op={Math.min(1, ph * 6) * (1 - ph) * (1 - inflow * 0.6)} />;
            })}
            <Label x={BX + 400} y={BY + 360} size={24} color={C.muted} anchor="start">
              bumi
            </Label>
          </g>
          <Tag x={BX} y={BY + 250} text="elektron bebas bergeser" color={C.pot} op={slot(t, cue(1) + 0.4, cue(2) + 0.1)} />
          <Tag x={BX} y={BY + 250} text={`muatan bola: ${extra > 0 ? `−${extra}` : '0'}`} color={extra > 0 ? C.pot : C.ink} op={ramp(t, cue(3), cue(3) + 0.5)} size={28} />
        </g>

        {/* B: elektrolit vs isolator, lalu sisir & kertas */}
        <g opacity={sB} transform="translate(620 500) scale(0.8) translate(-960 -500)">
          <g opacity={1 - comb}>
            <rect x={260} y={300} width={560} height={360} rx={24} fill="rgba(58,168,255,0.1)" stroke={C.water} strokeOpacity={0.5} strokeWidth={2} />
            <Label x={540} y={270} size={28} color={C.work}>
              elektrolit: ion bebas berpindah
            </Label>
            {Array.from({length: 10}, (_, k) => {
              const ph = (((t * 0.12 * (k % 2 ? 1 : -1) + k * 0.13) % 1) + 1) % 1;
              const x = 290 + 500 * ph;
              const y = 340 + ((k * 61) % 290);
              return <Pt key={k} x={x} y={y} r={16} sign={k % 2 ? 1 : -1} t={t} glow={false} op={Math.min(1, ph * 6) * (1 - ph) + 0.15} />;
            })}
            <rect x={1100} y={300} width={560} height={360} rx={24} fill="rgba(255,255,255,0.05)" stroke={C.faint} strokeWidth={2} />
            <Label x={1380} y={270} size={28} color={C.muted}>
              isolator: elektron terikat
            </Label>
            {Array.from({length: 6}, (_, k) => {
              const cx = 1200 + (k % 3) * 180;
              const cy = 400 + Math.floor(k / 3) * 160;
              return (
                <g key={k}>
                  <circle cx={cx + 8 * Math.sin(t * 2 + k)} cy={cy} r={40} fill={C.pot} opacity={0.22} />
                  <circle cx={cx} cy={cy} r={9} fill={C.heat} />
                </g>
              );
            })}
          </g>
          <g opacity={comb}>
            {/* sisir (−) di atas, kertas di bawah */}
            <g transform={`translate(0 ${mix(-120, 0, comb)})`}>
              <rect x={660} y={230} width={600} height={40} rx={10} fill={C.pot} opacity={0.9} />
              {Array.from({length: 24}, (_, k) => (
                <rect key={k} x={670 + k * 24.5} y={268} width={12} height={46} rx={4} fill={C.pot} opacity={0.9} />
              ))}
              {Array.from({length: 8}, (_, k) => (
                <text key={k} x={700 + k * 75} y={259} textAnchor="middle" fontFamily="Space Grotesk" fontWeight={700} fontSize={28} fill="#fff">
                  −
                </text>
              ))}
            </g>
            <g transform={`translate(0 ${mix(0, -150, pull)})`}>
              <rect x={700} y={520} width={520} height={260} rx={10} fill="#e9edf8" opacity={0.12} stroke="#e9edf8" strokeOpacity={0.4} strokeWidth={2} />
              {Array.from({length: 8}, (_, k) => {
                const cx = 770 + (k % 4) * 128;
                const cy = 585 + Math.floor(k / 4) * 125;
                const sh = 14 * comb;
                return (
                  <g key={k}>
                    <circle cx={cx} cy={cy + sh} r={32} fill={C.pot} opacity={0.25} />
                    <circle cx={cx} cy={cy} r={7} fill={C.heat} />
                    <text x={cx} y={cy - 22} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={20} fill={C.heat} opacity={comb}>
                      δ+
                    </text>
                    <text x={cx} y={cy + 62} textAnchor="middle" fontFamily="JetBrains Mono" fontSize={20} fill={C.pot} opacity={comb}>
                      δ−
                    </text>
                  </g>
                );
              })}
            </g>
            {/* tarikan (sisi dekat) vs tolakan (sisi jauh) */}
            <g opacity={ramp(t, cue(7) - 0.2, cue(7) + 0.6)}>
              <line x1={1260} y1={560} x2={1260} y2={420} stroke={C.force} strokeWidth={7} />
              <Head x={1260} y={412} ang={-90} color={C.force} s={14} />
              <Label x={1290} y={480} size={26} color={C.force} anchor="start">
                tarikan sisi dekat (kuat)
              </Label>
              <line x1={1260} y1={640} x2={1260} y2={720} stroke={C.muted} strokeWidth={5} />
              <Head x={1260} y={726} ang={90} color={C.muted} s={11} />
              <Label x={1290} y={690} size={26} color={C.muted} anchor="start">
                tolakan sisi jauh (lemah)
              </Label>
            </g>
          </g>
        </g>
      </Stage>
      <Board
        t={t}
        op={ramp(t, 0.2, 0.9)}
        title="Catatan: konduktor & isolator"
        accent={C.cyan}
        items={[
          {at: cue(0) + 0.5, node: <>batang (+) mendekati bola logam netral</>, color: C.heat},
          {at: wordOf(1, 'bebas'), node: <>logam: elektron bebas bergeser</>, color: C.pot},
          {at: cue(2) + 0.4, node: <>total tetap: (−Δq) + (+Δq) = 0</>, color: C.ink},
          {at: wordOf(3, 'bumi'), node: <>induksi: elektron masuk dari bumi</>, color: C.pot},
          {at: wordOf(4, 'negatif'), node: <>putus bumi dulu → bola (−)</>, color: C.pot},
          {at: cue(5) + 0.3, node: <>elektrolit: ion bebas berpindah</>, color: C.work},
          {at: wordOf(5, 'terikat'), node: <>isolator: elektron terikat</>, color: C.muted},
          {at: cue(6) + 0.4, node: <>polarisasi: δ+ dekat, δ− jauh</>, color: C.press},
          {at: cue(7) + 0.4, node: <>tarik dekat lebih kuat → tertarik</>, color: C.force},
        ]}
      />
    </AbsoluteFill>
  );
};
