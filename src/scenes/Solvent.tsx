import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {Board, Head, Ion, Steps, slot} from '../components/elec';
import {Frac, Label, Stage} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C} from '../theme';

// 12.8 Coulomb di dalam pelarut: selubung hidrasi (O menghadap Na⁺, H menghadap Cl⁻); gaya & energi dibagi εᵣ ≈ 78,5;
// Contoh 12.39: Na⁺–Cl⁻ 0,282 nm → 5,1 eV (≈ 200 k_BT) di vakum, 0,065 eV (≈ 2,5 k_BT) di air; jarak Bjerrum
// 56 nm (vakum), 2,3 nm (etanol), 0,71 nm (air); kristal garam larut → jawaban teka-teki pembuka.

const Water: React.FC<{x: number; y: number; a: number; s?: number}> = ({x, y, a, s = 0.55}) => {
  const h = (k: number) => [x + 60 * s * Math.cos(a + (k ? 0.91 : -0.91)), y + 60 * s * Math.sin(a + (k ? 0.91 : -0.91))];
  const [h1x, h1y] = h(0);
  const [h2x, h2y] = h(1);
  return (
    <g>
      <line x1={x} y1={y} x2={h1x} y2={h1y} stroke="#c8cfe6" strokeWidth={7 * s} />
      <line x1={x} y1={y} x2={h2x} y2={h2y} stroke="#c8cfe6" strokeWidth={7 * s} />
      <circle cx={x} cy={y} r={36 * s} fill="#ff6b6b" />
      <circle cx={h1x} cy={h1y} r={22 * s} fill="#eef3ff" />
      <circle cx={h2x} cy={h2y} r={22 * s} fill="#eef3ff" />
    </g>
  );
};

export const Solvent: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const sA = slot(t, -0.2, cue(4) + 0.1);
  const sB = slot(t, cue(4) - 0.1, cue(6) + 0.1);
  const sC = ramp(t, cue(6) - 0.1, cue(6) + 0.6);

  const shell = ramp(t, cue(0) + 0.4, cue(0) + 2.4, EASE_IN_OUT);
  const weaken = ramp(t, cue(1) - 0.2, cue(1) + 1.2);
  const sep = ramp(t, cue(3) + 0.2, cue(3) + 3, EASE_IN_OUT);
  const NaX = mix(470, 330, sep);
  const ClX = mix(720, 870, sep);

  // C: kristal larut
  const dis = ramp(t, cue(6) + 0.2, dur - 1.5, EASE_IN_OUT);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        <rect x={60} y={150} width={1120} height={730} rx={30} fill="rgba(58,168,255,0.07)" opacity={sA + sC} />
        {/* A: dua ion terhidrasi */}
        <g opacity={sA}>
          {[
            {cx: NaX, cy: 470, R: 110, face: 1},
            {cx: ClX, cy: 470, R: 130, face: -1},
          ].map((ion, j) =>
            Array.from({length: 8}, (_, k) => {
              const a = (k / 8) * Math.PI * 2 + t * 0.15 * (j ? -1 : 1);
              const rr = mix(260, ion.R, shell);
              const x = ion.cx + rr * Math.cos(a);
              const y = 470 + rr * Math.sin(a);
              // Na⁺: O (ujung negatif) menghadap ion → H menjauh; Cl⁻: H menghadap ion
              const facing = ion.face > 0 ? a : a + Math.PI;
              const orient = mix(k * 1.7 + t, facing, shell);
              return <Water key={`${j}${k}`} x={x} y={y} a={orient} />;
            }),
          )}
          <Ion x={NaX} y={470} r={42} label="Na⁺" color={C.work} t={t} />
          <Ion x={ClX} y={470} r={58} label="Cl⁻" color={C.spr} t={t} />
          {/* panah tarik melemah */}
          <g>
            <line x1={NaX + 50} y1={470} x2={NaX + 50 + mix(110, 22, weaken)} y2={470} stroke={C.force} strokeWidth={7} />
            <Head x={NaX + 56 + mix(110, 22, weaken)} y={470} ang={0} color={C.force} s={14} />
            <line x1={ClX - 66} y1={470} x2={ClX - 66 - mix(110, 22, weaken)} y2={470} stroke={C.force} strokeWidth={7} />
            <Head x={ClX - 72 - mix(110, 22, weaken)} y={470} ang={180} color={C.force} s={14} />
          </g>
          <Label x={600} y={690} size={30} color={C.cyan} font="mono" opacity={weaken}>
            di air: F dan U dibagi εᵣ ≈ 78,5
          </Label>
          {/* batang energi pemisahan vs k_BT (skala sama) */}
          {(() => {
            const shrink = ramp(t, cue(3) - 0.2, cue(3) + 1);
            const w = 860 * mix(1, 2.5 / 200, shrink);
            return (
              <g transform="translate(160 790)" opacity={ramp(t, cue(2), cue(2) + 0.6)}>
                <text x={0} y={-30} fontFamily="Inter" fontSize={26} fill={C.kin}>energi pemisahan Na⁺–Cl⁻</text>
                <rect x={0} y={-14} width={Math.max(w, 6)} height={24} rx={8} fill={C.kin} />
                <text x={Math.max(w, 6) + 14} y={6} fontFamily="JetBrains Mono" fontSize={22} fill={C.kin} opacity={shrink}>≈ 2,5 k<tspan baselineShift="sub" fontSize={15}>B</tspan>T</text>
                <rect x={0} y={24} width={860 / 200} height={18} rx={2} fill={C.heat} />
                <text x={16} y={42} fontFamily="Inter" fontSize={24} fill={C.heat}>
                  k<tspan baselineShift="sub" fontSize={15}>B</tspan>T = energi termal (skala sama)
                </text>
              </g>
            );
          })()}
        </g>

        {/* B: jarak Bjerrum */}
        <g opacity={sB}>
          <line x1={120} y1={480} x2={1120} y2={480} stroke={C.faint} strokeWidth={3} />
          <Ion x={110} y={480} r={30} label="+" color={C.work} t={t} />
          {[
            {nm: 0.71, c: C.cyan},
            {nm: 2.3, c: C.gold},
            {nm: 56, c: C.heat},
          ].map((b, k) => {
            const x = 120 + (Math.log10(b.nm) + 0.3) * 460;
            return <rect key={`r${k}`} x={140} y={474 - k * 0} width={(x - 140) * ramp(t, cue(4) + 0.3 + k * 0.5, cue(4) + 1.1 + k * 0.5)} height={12} rx={6} fill={b.c} opacity={0.25} transform={`translate(0 ${(k - 1) * 22})`} />;
          })}
          {[
            {nm: 0.71, c: C.cyan, l: 'air 0,71 nm'},
            {nm: 2.3, c: C.gold, l: 'etanol 2,3 nm'},
            {nm: 56, c: C.heat, l: 'vakum 56 nm'},
          ].map((b, k) => {
            const x = 120 + (Math.log10(b.nm) + 0.3) * 460;
            return (
              <g key={k} opacity={ramp(t, cue(4) + 0.3 + k * 0.5, cue(4) + 0.8 + k * 0.5)}>
                <line x1={x} y1={440} x2={x} y2={520} stroke={b.c} strokeWidth={4} />
                <circle cx={x} cy={480} r={9} fill={b.c} />
                <Label x={x} y={410 - k * 0} size={26} color={b.c} font="mono">
                  {b.l}
                </Label>
              </g>
            );
          })}
          <Label x={620} y={570} size={24} color={C.muted}>skala logaritmik jarak</Label>
          <Label x={620} y={680} size={28} color={C.ink} opacity={ramp(t, cue(5), cue(5) + 0.6)}>
            di air, tarikan hanya menang pada jarak sangat pendek
          </Label>
        </g>

        {/* C: kristal garam larut */}
        <g opacity={sC}>
          {Array.from({length: 36}, (_, k) => {
            const i = k % 6;
            const j = Math.floor(k / 6);
            const na = (i + j) % 2 === 0;
            const x0 = 420 + i * 62;
            const y0 = 330 + j * 62;
            const away = Math.max(0, dis * 1.6 - (j * 0.12 + i * 0.03));
            const a = k * 2.4;
            const x = x0 + away * 380 * Math.cos(a);
            const y = y0 + away * 300 * Math.sin(a);
            const fade = 1 - Math.min(1, Math.max(0, (away - 0.55) / 0.45)); // menyebar lalu memudar, tidak menempel di tepi
            return (
              <g key={k} opacity={fade}>
                <Ion x={x} y={y} r={na ? 18 : 25} label="" color={na ? C.work : C.spr} t={t} />
              </g>
            );
          })}
          <Label x={600} y={860} size={30} color={C.gold} opacity={ramp(t, wordOf(6, 'tetapan') - 0.2, wordOf(6, 'tetapan') + 0.6)}>
            jawabannya: tetapan dielektrik air ≈ 78,5
          </Label>
        </g>
      </Stage>

      <Board
        t={t}
        op={slot(t, 0.3, cue(2) - 0.1)}
        title="Coulomb di dalam air"
        accent={C.cyan}
        items={[
          {at: wordOf(0, 'Oksigen'), node: <>O (δ−) menghadap ion +</>, color: C.heat},
          {at: wordOf(0, 'hidrogen'), node: <>H (δ+) menghadap ion −</>, color: C.pot},
          {at: wordOf(1, 'tujuh'), node: <>F, U ÷ εᵣ (air ≈ 78,5)</>, color: C.cyan},
        ]}
      />
      <Steps
        x={1490}
        y={480}
        t={t}
        op={slot(t, cue(2) - 0.1, cue(4) + 0.1)}
        accent={C.cyan}
        title="Seberapa sulit memisahkan ion?"
        size={31}
        rows={[
          {at: wordOf(2, 'Ukurannya'), node: <>bandingkan dengan k<sub>B</sub>T = 0,0257 eV</>},
          {at: wordOf(2, 'memberi'), node: <>vakum: <Frac n="1,440 eV·nm" d="0,282 nm" /> ≈ 5,1 eV ≈ 200 k<sub>B</sub>T</>},
          {at: cue(3) + 0.3, node: <>air: <Frac n="5,1 eV" d="78,5" /> ≈ 0,065 eV</>},
          {at: wordOf(3, 'setengah'), node: <>≈ 2,5 k<sub>B</sub>T: gerak termal cukup</>, hl: true},
        ]}
      />
      <Board
        t={t}
        op={sB}
        title="Jarak Bjerrum"
        accent={C.gold}
        items={[
          {at: wordOf(4, 'Bjerrum'), node: <>|U| = k<sub>B</sub>T pada jarak ini</>, color: C.gold},
          {at: wordOf(4, 'air'), node: <>air: hanya ≈ 0,71 nm</>, color: C.cyan},
          {at: wordOf(5, 'tersebar'), node: <>ion mudah terpisah & tersebar</>, color: C.work},
        ]}
      />
    </AbsoluteFill>
  );
};
