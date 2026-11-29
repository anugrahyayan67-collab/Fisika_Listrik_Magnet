import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {AtomBall, Delta, H_COL, O_COL, Vec, waterH} from '../components/chem';
import {Board, Plan, Steps, slot} from '../components/elec';
import {Frac, Label, Stage, Sup} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// 12.9 Ikatan polar & momen dipol. A: alat Bagian 1–3 menyatu menjadi molekul H–Cl; awan elektron bergeser ke Cl
// (δ+ di H, δ− di Cl); p = δ·e·d (arah p: δ− → δ+); Contoh: HCl 1,08 D, 127 pm → δ ≈ 0,18 (peta berpikir); skala
// sifat ion HCl 18 %, NaCl(g) 80 %. B: air — dua dipol O–H 1,51 D pada 104,5°; komponen mendatar saling hapus,
// sepanjang sumbu menjumlah → 2(1,51)cos 52,25° = 1,85 D; air lurus (180°) → p = 0. Molekul HCl tetap sebagai sisipan.

const ten = (e: number | string) => (
  <>
    10<Sup>{e}</Sup>
  </>
);

const CL_COL = '#7fe0a0';
const TOOLS = ['F = kq₁q₂/r²', 'E = F/q', 'V = U/q', 'C = Q/V', '÷ εᵣ'];

export const Polar: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  // ---------- A: H–Cl ----------
  const gather = ramp(t, 0.2, cue(0) + 3.2, EASE_IN_OUT); // alat-alat terbang ke tengah
  const mol = ramp(t, cue(0) + 2.2, cue(0) + 3.6);
  const shift = ramp(t, wordOf(1, 'elektronegatif') - 0.4, wordOf(1, 'elektronegatif') + 1.6, EASE_IN_OUT);
  const dMinus = ramp(t, wordOf(1, 'parsial', 0) - 0.2, wordOf(1, 'parsial', 0) + 0.5);
  const dPlus = ramp(t, wordOf(1, 'parsial', 1) - 0.2, wordOf(1, 'parsial', 1) + 0.5);
  const pArrow = ramp(t, wordOf(2, 'Momen') - 0.2, wordOf(2, 'Momen') + 1.0);
  const dMark = ramp(t, wordOf(2, 'panjang') - 0.2, wordOf(2, 'panjang') + 0.6);
  const scale = ramp(t, cue(4) - 0.1, cue(4) + 0.7);
  const mHCl = ramp(t, wordOf(4, 'delapan', 0) - 0.3, wordOf(4, 'delapan', 0) + 1.2, EASE_IN_OUT);
  const mNaCl = ramp(t, wordOf(4, 'natrium') - 0.2, wordOf(4, 'delapan', 1) + 0.6, EASE_IN_OUT);
  // pindah ke pojok sebagai sisipan saat topik beralih ke air
  const toInset = ramp(t, cue(5) - 0.3, cue(5) + 1.2, EASE_IN_OUT);
  const gx = mix(600, 250, toInset);
  const gy = mix(420, 240, toInset);
  const gs = mix(1.35, 0.42, toInset);
  const chi = ramp(t, wordOf(1, 'elektronegatif') - 0.2, wordOf(1, 'elektronegatif') + 1.2) * (1 - scale);
  const scaleOp = scale * (1 - toInset);

  // awan elektron: pusat bergeser dari tengah ikatan ke arah Cl
  const cloudX = mix(-20, 55, shift);
  const breathe = 1 + 0.03 * Math.sin(t * 2.1);

  // ---------- B: air ----------
  const sB = ramp(t, cue(5) - 0.1, cue(5) + 0.9);
  const OX = 690;
  const OY = 380;
  const open = ramp(t, wordOf(7, 'lurus') - 0.3, wordOf(7, 'lurus') + 1.6, EASE_IN_OUT) * (1 - ramp(t, wordOf(7, 'Bentuk') - 0.3, wordOf(7, 'Bentuk') + 1.4, EASE_IN_OUT));
  const half = mix((52.25 * Math.PI) / 180, Math.PI / 2, open);
  const S = 1.45; // skala molekul air
  const [h1, h2] = waterH(OX, OY, Math.PI / 2, S, half);
  const PXD = 78; // px per debye
  const bondVec = ramp(t, wordOf(5, 'lima') - 0.3, wordOf(5, 'lima') + 0.8);
  const comps = ramp(t, cue(6) - 0.1, cue(6) + 0.9);
  const cancel = ramp(t, wordOf(6, 'meniadakan') - 0.2, wordOf(6, 'meniadakan') + 0.9);
  const sum = ramp(t, wordOf(6, 'menjumlah') - 0.2, wordOf(6, 'menjumlah') + 1.0);
  const Lb = 1.51 * PXD;
  // dipol ikatan digambar sejajar ikatan, digeser keluar 62 px agar tidak menutupi batang ikatan
  const bond = (sgn: number) => {
    const a = Math.PI / 2 + sgn * half; // arah O → H
    const nx = Math.cos(a + sgn * (Math.PI / 2));
    const ny = Math.sin(a + sgn * (Math.PI / 2));
    const off = 62;
    const x1 = OX + 40 * Math.cos(a) + off * nx;
    const y1 = OY + 40 * Math.sin(a) + off * ny;
    return {x1, y1, x2: x1 + Lb * Math.cos(a), y2: y1 + Lb * Math.sin(a), cx: Lb * Math.cos(a), cy: Lb * Math.sin(a)};
  };
  const b1 = bond(-1);
  const b2 = bond(1);
  const resLen = 2 * Lb * Math.cos(half); // komponen sepanjang sumbu menjumlah
  const pD = 2 * 1.51 * Math.cos(half);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* alat-alat Bagian 1–3 berkumpul lalu menyatu */}
        {TOOLS.map((s, k) => {
          const a0 = (k / TOOLS.length) * Math.PI * 2 + 0.4;
          const R = mix(420, 0, gather);
          const a = a0 + gather * 1.4 + t * 0.15;
          const op = ramp(t, 0.1 + k * 0.15, 0.6 + k * 0.15) * (1 - ramp(t, cue(0) + 2.4, cue(0) + 3.4));
          return (
            <g key={s} opacity={op} transform={`translate(${600 + R * Math.cos(a) * 1.25} ${420 + R * Math.sin(a) * 0.8}) scale(${mix(1.35, 0.4, gather)})`}>
              <rect x={-118} y={-30} width={236} height={60} rx={30} fill="rgba(10,16,36,0.9)" stroke={[C.heat, C.force, C.spr, C.gold, C.cyan][k]} strokeWidth={2.5} />
              <text x={0} y={2} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.serif} fontStyle="italic" fontSize={28} fill={C.ink}>
                {s}
              </text>
            </g>
          );
        })}

        {/* molekul H–Cl (pindah menjadi sisipan) */}
        <g transform={`translate(${gx} ${gy}) scale(${gs})`} opacity={mol}>
          <rect x={-330} y={-200} width={660} height={380} rx={30} fill="rgba(10,16,36,0.6)" stroke={C.faint} strokeWidth={3} opacity={toInset} />
          <line x1={-150} y1={0} x2={120} y2={0} stroke="#c8cfe6" strokeWidth={14} strokeLinecap="round" />
          <AtomBall x={-150} y={0} r={40} color={H_COL} label="H" />
          <AtomBall x={120} y={0} r={70} color={CL_COL} label="Cl" />
          {/* awan elektron ikatan */}
          <ellipse cx={cloudX} cy={0} rx={190 * breathe} ry={95 * breathe} fill={C.pot} opacity={0.16 + 0.06 * shift} />
          <ellipse cx={cloudX + 15 * shift} cy={0} rx={120 * breathe} ry={64 * breathe} fill={C.pot} opacity={0.14 + 0.08 * shift} />
          {Array.from({length: 2}, (_, k) => {
            const ph = t * 2.4 + k * Math.PI;
            const ex = cloudX + 15 * shift + 130 * Math.cos(ph) * (1 - 0.25 * shift) + 30 * shift * Math.cos(ph);
            const ey = 52 * Math.sin(ph);
            return <circle key={k} cx={ex} cy={ey} r={9} fill="#9fd4ff" opacity={0.9} />;
          })}
          <Delta x={-150} y={-82} sign={1} op={dPlus} />
          <Delta x={120} y={-112} sign={-1} op={dMinus} />
          {/* momen dipol: dari δ− (Cl) ke δ+ (H) */}
          <Vec x1={150} y1={-150} x2={mix(150, -170, pArrow)} y2={-150} color={C.gold} w={7} head={18} op={pArrow} />
          <text x={-10} y={-178} textAnchor="middle" fontFamily={FONT.serif} fontStyle="italic" fontWeight={700} fontSize={36} fill={C.gold} opacity={pArrow}>
            p  (δ− → δ+)
          </text>
          {/* panjang ikatan d */}
          <g opacity={dMark}>
            <line x1={-150} y1={110} x2={120} y2={110} stroke={C.ink} strokeWidth={2.5} />
            <line x1={-150} y1={96} x2={-150} y2={124} stroke={C.ink} strokeWidth={2.5} />
            <line x1={120} y1={96} x2={120} y2={124} stroke={C.ink} strokeWidth={2.5} />
            <text x={-15} y={148} textAnchor="middle" fontFamily={FONT.serif} fontStyle="italic" fontSize={32} fill={C.ink}>
              d = 127 pm
            </text>
          </g>
        </g>
        {/* keelektronegatifan Pauling: H 2,20, Cl 3,16 */}
        <g opacity={chi * (1 - toInset)}>
          <Label x={600} y={712} size={24} color={C.muted}>keelektronegatifan (Pauling)</Label>
          {[
            {l: 'H', v: 2.2, c: H_COL, x: 330},
            {l: 'Cl', v: 3.16, c: CL_COL, x: 870},
          ].map((b) => (
            <g key={b.l}>
              <rect x={b.x - 120} y={750} width={240} height={22} rx={11} fill="rgba(255,255,255,0.08)" />
              <rect x={b.x - 120} y={750} width={(240 * b.v * chi) / 4} height={22} rx={11} fill={b.c} opacity={0.85} />
              <Label x={b.x - 140} y={761} size={28} color={b.c} anchor="end">{b.l}</Label>
              <Label x={b.x + 138} y={761} size={26} color={C.ink} anchor="start" font="mono">{b.v.toFixed(2).replace('.', ',')}</Label>
            </g>
          ))}
        </g>

        {/* skala sifat ion */}
        <g opacity={scaleOp}>
          <defs>
            <linearGradient id="ionicBar" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={C.pot} />
              <stop offset="100%" stopColor={C.heat} />
            </linearGradient>
          </defs>
          <rect x={200} y={740} width={800} height={22} rx={11} fill="url(#ionicBar)" opacity={0.85} />
          {[0, 25, 50, 75, 100].map((v) => (
            <g key={v}>
              <line x1={200 + 8 * v} y1={768} x2={200 + 8 * v} y2={780} stroke={C.faint} strokeWidth={2} />
              <Label x={200 + 8 * v} y={802} size={22} color={C.muted} font="mono">{`${v} %`}</Label>
            </g>
          ))}
          <Label x={200} y={846} size={24} color={C.pot} anchor="start">kovalen murni</Label>
          <Label x={1000} y={846} size={24} color={C.heat} anchor="end">ionik penuh</Label>
          <g opacity={mHCl} transform={`translate(${200 + 8 * 18 * mHCl} 751)`}>
            <path d="M0,-24 L-12,-44 L12,-44 Z" fill={C.gold} />
            <circle r={13} fill={C.gold} stroke="#0b1022" strokeWidth={3} />
            <Label x={0} y={-66} size={26} color={C.gold}>HCl 18 %</Label>
          </g>
          <g opacity={mNaCl} transform={`translate(${200 + 8 * 80 * mNaCl} 751)`}>
            <circle r={13} fill={C.heat} stroke="#0b1022" strokeWidth={3} />
            <path d="M0,-24 L-12,-44 L12,-44 Z" fill={C.heat} />
            <Label x={0} y={-66} size={26} color={C.heat}>NaCl (gas) 80 %</Label>
          </g>
        </g>

        {/* B: molekul air dan dipolnya */}
        <g opacity={sB}>
          {/* pengukur besar momen dipol (ikut berubah saat sudut dibuka) */}
          <g opacity={sum}>
            <Label x={630} y={772} size={24} color={C.muted}>besar momen dipol air</Label>
            <rect x={260} y={800} width={740} height={20} rx={10} fill="rgba(255,255,255,0.08)" />
            <rect x={260} y={800} width={(740 * pD) / 2.2} height={20} rx={10} fill={C.gold} opacity={0.85} />
            {[0, 0.5, 1, 1.5, 2].map((v) => (
              <Label key={v} x={260 + (740 * v) / 2.2} y={846} size={22} color={C.muted} font="mono">{`${String(v).replace('.', ',')} D`}</Label>
            ))}
            <circle cx={260 + (740 * pD) / 2.2} cy={810} r={14} fill={C.gold} stroke="#0b1022" strokeWidth={3} />
          </g>
          <line x1={OX} y1={OY - 120} x2={OX} y2={OY + 380} stroke={C.faint} strokeWidth={2} strokeDasharray="8 8" />
          <line x1={OX} y1={OY} x2={h1[0]} y2={h1[1]} stroke="#c8cfe6" strokeWidth={16} strokeLinecap="round" />
          <line x1={OX} y1={OY} x2={h2[0]} y2={h2[1]} stroke="#c8cfe6" strokeWidth={16} strokeLinecap="round" />
          <AtomBall x={h1[0]} y={h1[1]} r={42} color={H_COL} label="H" />
          <AtomBall x={h2[0]} y={h2[1]} r={42} color={H_COL} label="H" />
          <AtomBall x={OX} y={OY} r={70} color={O_COL} label="O" />
          <Delta x={OX} y={OY - 108} sign={-1} op={bondVec} />
          <Delta x={h1[0] + 50} y={h1[1] + 52} sign={1} op={bondVec} size={30} />
          <Delta x={h2[0] - 50} y={h2[1] + 52} sign={1} op={bondVec} size={30} />
          {/* busur sudut */}
          <path d={`M${OX + 78 * Math.cos(Math.PI / 2 - half)},${OY + 78 * Math.sin(Math.PI / 2 - half)} A78,78 0 0 1 ${OX + 78 * Math.cos(Math.PI / 2 + half)},${OY + 78 * Math.sin(Math.PI / 2 + half)}`} fill="none" stroke={C.gold} strokeWidth={3} opacity={bondVec} />
          <Label x={OX} y={OY + 128} size={26} color={C.gold} font="mono" opacity={bondVec * (1 - open)}>
            104,5°
          </Label>
          <Label x={OX} y={OY + 128} size={26} color={C.gold} font="mono" opacity={bondVec * open}>
            {`${Math.round((2 * half * 180) / Math.PI)}°`}
          </Label>
          {/* dipol ikatan O→H, sejajar ikatan */}
          <Vec x1={b1.x1} y1={b1.y1} x2={b1.x2} y2={b1.y2} color={C.spr} w={6} head={15} op={bondVec} />
          <Vec x1={b2.x1} y1={b2.y1} x2={b2.x2} y2={b2.y2} color={C.spr} w={6} head={15} op={bondVec} />
          <Label x={b1.x2 + 78} y={b1.y2 - 6} size={24} color={C.spr} font="mono" opacity={bondVec * (1 - comps)}>1,51 D</Label>
          <Label x={b2.x2 - 78} y={b2.y2 - 6} size={24} color={C.spr} font="mono" opacity={bondVec * (1 - comps)}>1,51 D</Label>
          {/* komponen di titik pangkal resultan: mendatar (saling hapus) dan sepanjang sumbu (menjumlah) */}
          <g opacity={comps}>
            {[b1, b2].map((b, k) => (
              <Vec key={k} x1={OX} y1={OY + 175} x2={OX + b.cx} y2={OY + 175} color={C.press} w={5} head={13} op={1 - 0.7 * cancel} dash="10 7" />
            ))}
            <path d={`M${OX - 120},${OY + 152} l46,46 M${OX - 74},${OY + 152} l-46,46 M${OX + 74},${OY + 152} l46,46 M${OX + 120},${OY + 152} l-46,46`} stroke={C.press} strokeWidth={5} opacity={cancel} strokeLinecap="round" />
            <Label x={OX - 150} y={OY + 175} size={24} color={C.press} anchor="end" opacity={cancel}>mendatar: saling hapus</Label>
          </g>
          <Vec x1={OX} y1={OY + 175} x2={OX} y2={OY + 175 + resLen * sum} color={C.gold} w={10} head={22} op={sum} />
          <Label x={OX + 36} y={OY + 175 + resLen * 0.55} size={30} color={C.gold} anchor="start" font="mono" opacity={sum * (1 - open)}>
            p = 1,85 D
          </Label>
          <Label x={OX + 40} y={OY + 250} size={30} color={C.gold} anchor="start" font="mono" opacity={sum * open}>
            {`p = ${pD.toFixed(2).replace('.', ',')} D`}
          </Label>
        </g>
      </Stage>

      {/* panel kanan */}
      <Board
        t={t}
        op={slot(t, 0.3, cue(3) - 0.1)}
        title="Ikatan polar"
        accent={C.gold}
        items={[
          {at: cue(0) + 1.2, node: <>alat: Coulomb, medan, potensial, εᵣ</>, color: C.muted},
          {at: wordOf(1, 'elektronegatif'), node: <>elektron condong ke atom lebih elektronegatif</>, color: C.pot},
          {at: wordOf(1, 'parsial', 0), node: <>Cl mendapat δ−, H mendapat δ+</>, color: C.heat},
          {at: wordOf(2, 'Momen'), node: <>p = δ · e · d</>, color: C.gold},
          {at: wordOf(2, 'bergeser'), node: <>dari p terukur → δ (muatan yang bergeser)</>, color: C.cyan},
        ]}
      />
      <Stage>
        <Plan
          t={t}
          op={slot(t, cue(3) - 0.1, cue(5) + 0.1)}
          title="PETA BERPIKIR"
          nodes={[
            {id: 'D', label: 'muatan parsial δ', value: '≈ 0,18', x: 1490, y: 200, ask: wordOf(3, 'Ditanya'), solve: wordOf(3, 'Hasilnya'), w: 250},
            {id: 'p', label: 'p (C·m)', value: '3,60×10⁻³⁰', x: 1265, y: 330, ask: wordOf(3, 'Balik'), solve: wordOf(3, 'coulomb'), w: 205},
            {id: 'e', label: 'e', value: '1,602×10⁻¹⁹', x: 1490, y: 330, ask: wordOf(3, 'Balik') + 0.3, given: true, w: 205},
            {id: 'd', label: 'd (m)', value: '1,27×10⁻¹⁰', x: 1715, y: 330, ask: wordOf(3, 'Balik') + 0.6, solve: wordOf(3, 'pikometer', 1), w: 205},
          ]}
          edges={[
            ['p', 'D'],
            ['e', 'D'],
            ['d', 'D'],
          ]}
        />
      </Stage>
      <Steps
        x={1490}
        y={640}
        t={t}
        op={slot(t, cue(3) - 0.1, cue(5) + 0.1)}
        accent={C.gold}
        size={30}
        rows={[
          {at: wordOf(3, 'Balik'), label: 'balik rumus', node: <>δ = <Frac n="p" d="e d" /></>},
          {at: wordOf(3, 'coulomb'), label: 'satuan', node: <>1,08 D × 3,336 × {ten('−30')} = 3,60 × {ten('−30')} C·m</>},
          {at: wordOf(3, 'pikometer', 1), label: 'satuan', node: <>127 pm = 1,27 × {ten('−10')} m</>},
          {at: wordOf(3, 'Hasilnya'), label: 'hitung', node: <>δ = <Frac n={<>3,60 × {ten('−30')}</>} d={<>(1,602 × {ten('−19')})(1,27 × {ten('−10')})</>} /> ≈ 0,18</>, hl: true},
          {at: cue(4) + 0.2, label: 'cek', node: <>0 &lt; δ &lt; 1: kovalen polar ✓</>},
        ]}
      />
      <Steps
        x={1490}
        y={480}
        t={t}
        op={sB}
        accent={C.spr}
        title="Momen dipol air"
        size={31}
        rows={[
          {at: wordOf(5, 'lima'), label: 'tiap O–H', node: <>1,51 D, sudut 104,5°</>},
          {at: cue(6) + 0.3, label: 'mendatar', node: <>+ dan − saling hapus</>},
          {at: wordOf(6, 'menjumlah'), label: 'sumbu', node: <>p = 2 (1,51) cos 52,25°</>},
          {at: wordOf(6, 'Hasilnya'), label: 'hasil', node: <>p ≈ 1,85 D (terukur 1,85 D)</>, hl: true},
          {at: wordOf(7, 'lurus'), label: 'jika lurus', node: <>p = 2 (1,51) cos 90° = 0</>},
          {at: wordOf(7, 'Bentuk'), label: 'kesimpulan', node: <>bentuk bengkok → air polar</>, hl: true},
        ]}
      />
    </AbsoluteFill>
  );
};
