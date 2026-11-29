import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, cyc, mix, ramp} from '../anim';
import {AtomBall, Vec, WaterMol, waterH} from '../components/chem';
import {Ion, Steps, slot} from '../components/elec';
import {Frac, Label, Stage, Sup} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// 12.9 Gaya antarmolekul. A: tangga tarikan (ion–ion 1/r, ion–dipol 1/r², dipol–dipol 1/r³, dispersi 1/r⁶) sebagai
// kurva yang makin curam. B: Na⁺ dikelilingi 6 air (O menghadap ion, r = 0,24 nm): U = −kep/r² ≈ −1,54×10⁻¹⁹ J ≈
// −93 kJ/mol ≈ 37 k_BT; energi hidrasi Na⁺ + Cl⁻ ≈ 784 kJ/mol membayar energi kisi 787 (ΔH larut ≈ +4 kJ/mol).
// C: dua air segaris kepala–ekor, r = 0,28 nm: U = −2kp²/r³ ≈ −3,1×10⁻²⁰ J ≈ −19 kJ/mol (ikatan H terukur ≈ 20),
// ≈ 8 k_BT; jaringan air cair dengan ikatan hidrogen yang putus–sambung.

const ten = (e: number | string) => (
  <>
    10<Sup>{e}</Sup>
  </>
);

const CURVES = [
  {n: 1, l: 'ion–ion  ∝ 1/r', c: C.heat},
  {n: 2, l: 'ion–dipol  ∝ 1/r²', c: C.kin},
  {n: 3, l: 'dipol–dipol  ∝ 1/r³', c: C.gold},
  {n: 6, l: 'dispersi  ∝ 1/r⁶', c: C.cyan},
];
const GX0 = 200;
const GX1 = 1100;
const GY0 = 760;
const GH = 520;
const gxOf = (r: number) => GX0 + ((r - 1) / 3) * (GX1 - GX0);
const curve = (n: number) =>
  Array.from({length: 90}, (_, i) => {
    const r = 1 + (3 * i) / 89;
    return `${i ? 'L' : 'M'}${gxOf(r).toFixed(1)},${(GY0 - GH * r ** -n).toFixed(1)}`;
  }).join(' ');

// jaringan air cair (posisi tetap, orientasi bergoyang)
const NET = [
  [170, 720], [320, 760], [470, 715], [620, 765], [770, 720], [920, 760], [1070, 715],
  [240, 840], [400, 850], [560, 835], [720, 850], [880, 835], [1040, 848], [1130, 600], [140, 590],
] as [number, number][];
const PAIRS: [number, number][] = [];
NET.forEach((a, i) =>
  NET.forEach((b, j) => {
    if (j > i && Math.hypot(a[0] - b[0], a[1] - b[1]) < 190) PAIRS.push([i, j]);
  }),
);

export const Intermol: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  // ---------- A: grafik tangga (lalu menjadi sisipan pojok) ----------
  const gIn = ramp(t, -0.2, 0.8);
  const draw = (k: number) => ramp(t, cue(0) + 0.6 + k * 1.3, cue(0) + 2.0 + k * 1.3, EASE_IN_OUT);
  const toInset = ramp(t, cue(1) - 0.4, cue(1) + 1.0, EASE_IN_OUT);
  const gS = mix(1, 0.34, toInset);
  const gT = `translate(${mix(0, 40, toInset)} ${mix(0, 90, toInset)}) scale(${gS})`;
  // kurva yang sedang dibahas disorot di sisipan
  const focusIonDip = ramp(t, cue(1) + 0.4, cue(1) + 1.2) * (1 - ramp(t, cue(4) - 0.3, cue(4) + 0.4));
  const focusDipDip = ramp(t, cue(4) - 0.3, cue(4) + 0.4);

  // ---------- B: Na⁺ terhidrasi ----------
  const sB = ramp(t, cue(1) - 0.2, cue(1) + 0.8);
  const toB2 = ramp(t, cue(4) - 0.4, cue(4) + 1.2, EASE_IN_OUT); // B mengecil ke pojok kanan atas
  const nX = mix(720, 1000, toB2);
  const nY = mix(540, 250, toB2);
  const nS = mix(1, 0.42, toB2);
  const gather = ramp(t, cue(1) + 0.2, wordOf(1, 'oksigennya') + 0.8, EASE_IN_OUT);
  const R = 150; // 0,24 nm
  const rMark = ramp(t, wordOf(1, 'jarak') - 0.2, wordOf(1, 'jarak') + 0.6) * (1 - toB2);
  // kristal & ion yang terlepas (baris 3)
  const sCry = ramp(t, cue(3) - 0.2, cue(3) + 0.7) * (1 - toB2);

  // ---------- C: dua air segaris + jaringan ----------
  const sC = ramp(t, cue(4) - 0.1, cue(4) + 1.0);
  const AX = 470;
  const BX = 470 + 300; // 0,28 nm (O–O)
  const WY = 500;
  const hb = ramp(t, wordOf(5, 'hidrogen') - 0.3, wordOf(5, 'hidrogen') + 0.6);
  const net = ramp(t, cue(6) - 0.1, cue(6) + 1.2);

  // ---------- batang perbandingan (bawah) ----------
  const bar1 = ramp(t, wordOf(2, 'puluh') - 0.2, wordOf(2, 'puluh') + 0.7) * (1 - ramp(t, cue(3) - 0.3, cue(3) + 0.3));
  const bar2 = ramp(t, cue(3) + 0.3, cue(3) + 1.0) * (1 - ramp(t, cue(4) - 0.3, cue(4) + 0.3));
  const bar3 = ramp(t, wordOf(4, 'sembilan') - 0.2, wordOf(4, 'sembilan') + 0.7) * (1 - ramp(t, cue(6) - 0.3, cue(6) + 0.5));
  const bar3b = ramp(t, wordOf(5, 'dua') - 0.2, wordOf(5, 'dua') + 0.6);
  const bar3c = ramp(t, wordOf(6, 'delapan') - 0.2, wordOf(6, 'delapan') + 0.6);
  const Bars: React.FC<{op: number; rows: {l: string; v: number; txt: string; c: string; op?: number}[]; max: number; note?: React.ReactNode; noteOp?: number}> = ({op, rows, max, note, noteOp = 1}) =>
    op <= 0.001 ? null : (
      <g opacity={op}>
        {rows.map((b, k) => (
          <g key={b.l} opacity={b.op ?? 1}>
            <Label x={330} y={800 + k * 40} size={24} color={b.c} anchor="end">{b.l}</Label>
            <rect x={346} y={787 + k * 40} width={Math.max(4, (560 * b.v) / max) * (b.op ?? 1)} height={26} rx={9} fill={b.c} opacity={0.85} />
            <Label x={360 + Math.max(4, (560 * b.v) / max)} y={800 + k * 40} size={24} color={C.ink} anchor="start" font="mono">{b.txt}</Label>
          </g>
        ))}
        {note ? (
          <Label x={346} y={752} size={26} color={C.gold} anchor="start" opacity={noteOp}>{note}</Label>
        ) : null}
      </g>
    );

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* A: grafik tangga tarikan */}
        <g opacity={gIn} transform={gT}>
          <rect x={120} y={150} width={1020} height={680} rx={40} fill="rgba(10,16,36,0.75)" stroke={C.faint} strokeWidth={4} opacity={toInset} />
          <line x1={GX0} y1={GY0} x2={GX1 + 30} y2={GY0} stroke={C.faint} strokeWidth={3} />
          <line x1={GX0} y1={GY0} x2={GX0} y2={GY0 - GH - 40} stroke={C.faint} strokeWidth={3} />
          <Label x={GX1} y={GY0 + 40} size={28} color={C.muted}>jarak r</Label>
          <Label x={GX0 + 14} y={GY0 - GH - 30} size={28} color={C.muted} anchor="start">kekuatan tarikan |U|</Label>
          {CURVES.map((c, k) => {
            const hl = c.n === 2 ? focusIonDip : c.n === 3 ? focusDipDip : 0;
            return (
              <g key={c.n}>
                <path d={curve(c.n)} fill="none" stroke={c.c} strokeOpacity={0.18} strokeWidth={14} pathLength={100} strokeDasharray="100 100" strokeDashoffset={100 * (1 - draw(k))} />
                <path d={curve(c.n)} fill="none" stroke={c.c} strokeWidth={4 + 5 * hl} pathLength={100} strokeDasharray="100 100" strokeDashoffset={100 * (1 - draw(k))} />
                <g opacity={draw(k) * (1 - toInset)}>
                  <line x1={720} y1={250 + k * 50} x2={790} y2={250 + k * 50} stroke={c.c} strokeWidth={6} strokeLinecap="round" />
                  <Label x={810} y={250 + k * 50} size={28} color={c.c} anchor="start">
                    {c.l}
                  </Label>
                </g>
              </g>
            );
          })}
        </g>

        {/* B: Na⁺ dikelilingi 6 air, O menghadap ion */}
        <g opacity={sB} transform={`translate(${nX} ${nY}) scale(${nS})`}>
          <circle r={R + 120} fill="rgba(10,16,36,0.7)" stroke={C.faint} strokeWidth={4} opacity={toB2} />
          {Array.from({length: 6}, (_, k) => {
            const a = (k / 6) * Math.PI * 2 + 0.3 + 0.08 * Math.sin(t * 0.7);
            const rr = mix(R + 260, R, gather) + 6 * Math.sin(t * 1.6 + k);
            const x = rr * Math.cos(a);
            const y = rr * Math.sin(a);
            // O menghadap ion: garis bagi (O → H) menunjuk menjauhi ion
            const face = a + 0.12 * Math.sin(t * 1.3 + k * 2);
            const ang = mix(k * 1.9 + t * 0.8, face, gather);
            return <WaterMol key={k} x={x} y={y} ang={ang} s={0.62} op={gather * 0.6 + 0.4} />;
          })}
          <Ion x={0} y={0} r={44} label="Na⁺" color={C.work} t={t} />
          {/* jarak r */}
          <g opacity={rMark}>
            <line x1={0} y1={0} x2={R * Math.cos(0.3)} y2={R * Math.sin(0.3)} stroke={C.gold} strokeWidth={3} strokeDasharray="7 6" />
            <Label x={R + 70} y={R * 0.31 + 52} size={26} color={C.gold} font="mono" anchor="start">0,24 nm</Label>
          </g>
        </g>
        <Label x={720} y={290} size={26} color={C.muted} opacity={sB * (1 - toB2) * ramp(t, wordOf(1, 'oksigennya'), wordOf(1, 'oksigennya') + 0.6)}>
          ujung O (δ−) menghadap Na⁺
        </Label>

        {/* kristal: ion lepas lalu dipeluk air (berulang halus) */}
        <g opacity={sCry}>
          {Array.from({length: 20}, (_, k) => {
            const i = k % 4;
            const j = Math.floor(k / 4);
            const na = (i + j) % 2 === 0;
            return <Ion key={k} x={130 + i * 46} y={430 + j * 46} r={na ? 13 : 18} label="" color={na ? C.work : C.spr} t={t} />;
          })}
          {[0, 1].map((m) => {
            const ph = ((t * 0.32 + m * 0.5) % 1 + 1) % 1;
            const go = Math.min(1, ph / 0.55);
            const x = mix(268, 410, go);
            const y = 476 + m * 92;
            const hug = Math.max(0, Math.min(1, (ph - 0.4) / 0.3));
            const f = cyc(ph);
            return (
              <g key={m} opacity={f}>
                {Array.from({length: 4}, (_, q) => {
                  const a = (q / 4) * Math.PI * 2 + 0.6;
                  const rr = mix(90, 38, hug);
                  return <WaterMol key={q} x={x + rr * Math.cos(a)} y={y + rr * Math.sin(a)} ang={m === 0 ? a : a + Math.PI} s={0.24} op={hug} />;
                })}
                <Ion x={x} y={y} r={m === 0 ? 13 : 18} label="" color={m === 0 ? C.work : C.spr} t={t} />
              </g>
            );
          })}
          <Label x={230} y={690} size={22} color={C.muted}>kristal → ion terhidrasi</Label>
        </g>

        {/* C: dua air segaris kepala–ekor */}
        <g opacity={sC}>
          {/* jaringan air cair (baris 6) */}
          <g opacity={net}>
            {PAIRS.map(([i, j], k) => {
              const blink = 0.5 + 0.5 * Math.sin(t * (1.1 + (k % 5) * 0.23) + k * 1.7);
              const on = Math.max(0, Math.min(1, (blink - 0.35) / 0.3)); // putus–sambung mulus
              return <line key={k} x1={NET[i][0]} y1={NET[i][1]} x2={NET[j][0]} y2={NET[j][1]} stroke={C.cyan} strokeWidth={3} strokeDasharray="6 7" opacity={0.75 * on} />;
            })}
            {NET.map((p, k) => (
              <WaterMol key={k} x={p[0] + 6 * Math.sin(t * 1.2 + k)} y={p[1] + 6 * Math.cos(t * 1.1 + k * 2)} ang={k * 2.1 + 0.6 * Math.sin(t * 0.9 + k)} s={0.42} />
            ))}
          </g>
          {(() => {
            const wob = 0.05 * Math.sin(t * 1.4);
            const [ha1, ha2] = waterH(AX, WY, wob, 0.9);
            const hMid: [number, number] = [(ha1[0] + ha2[0]) / 2, (ha1[1] + ha2[1]) / 2];
            return (
              <g>
                <line x1={hMid[0] + 26} y1={hMid[1]} x2={BX - 44} y2={WY} stroke={C.cyan} strokeWidth={5} strokeDasharray="9 8" opacity={hb * (0.75 + 0.25 * Math.sin(t * 3))} />
                <WaterMol x={AX} y={WY} ang={wob} s={0.9} labels />
                <WaterMol x={BX} y={WY} ang={-wob} s={0.9} labels />
                <Vec x1={AX - 40} y1={WY - 120} x2={AX + 110} y2={WY - 120} color={C.gold} w={7} head={17} />
                <Vec x1={BX - 40} y1={WY - 120} x2={BX + 110} y2={WY - 120} color={C.gold} w={7} head={17} />
                <Label x={AX + 35} y={WY - 152} size={26} color={C.gold} font="serif" italic>p</Label>
                <Label x={BX + 35} y={WY - 152} size={26} color={C.gold} font="serif" italic>p</Label>
                <line x1={AX} y1={WY + 120} x2={BX} y2={WY + 120} stroke={C.ink} strokeWidth={2.5} />
                <line x1={AX} y1={WY + 106} x2={AX} y2={WY + 134} stroke={C.ink} strokeWidth={2.5} />
                <line x1={BX} y1={WY + 106} x2={BX} y2={WY + 134} stroke={C.ink} strokeWidth={2.5} />
                <Label x={(AX + BX) / 2} y={WY + 160} size={26} color={C.ink} font="mono">r = 0,28 nm</Label>
                <Label x={(hMid[0] + BX) / 2 + 10} y={WY - 40} size={26} color={C.cyan} font="mono" opacity={hb}>H···O</Label>
              </g>
            );
          })()}
        </g>

        {/* batang perbandingan energi (kJ/mol) */}
        <Bars
          op={bar1}
          max={100}
          rows={[
            {l: 'Na⁺–air |U|', v: 93, txt: '93', c: C.kin},
            {l: 'energi termal', v: 2.5, txt: '2,5  (37× lebih kecil)', c: C.heat},
          ]}
        />
        <Bars
          op={bar2}
          max={800}
          rows={[
            {l: 'energi kisi', v: 787, txt: '787', c: C.spr},
            {l: 'hidrasi Na⁺ + Cl⁻', v: 784, txt: '≈ 784', c: C.cyan},
          ]}
          note="larut: selisih ≈ +4"
        />
        <Bars
          op={bar3}
          max={22}
          rows={[
            {l: 'model dipol', v: 19, txt: '19', c: C.gold},
            {l: 'ikatan H terukur', v: 20, txt: '≈ 20', c: C.cyan, op: bar3b},
          ]}
          note={<>≈ 8 k<tspan baselineShift="sub" fontSize={17}>B</tspan>T</>}
          noteOp={bar3c}
        />
        <Label x={1150} y={760} size={22} color={C.muted} anchor="end" opacity={Math.max(bar1, bar2, bar3)}>
          kJ/mol
        </Label>
      </Stage>

      <Steps
        x={1490}
        y={262}
        t={t}
        op={1}
        accent={C.gold}
        title="Tangga tarikan"
        size={26}
        rows={[
          {at: cue(0) + 0.8, label: 'ion–ion', node: <>U ∝ 1/r</>},
          {at: cue(0) + 2.1, label: 'ion–dipol', node: <>U ∝ 1/r²</>},
          {at: cue(0) + 3.4, label: 'dipol–dipol', node: <>U ∝ 1/r³</>},
          {at: cue(0) + 4.7, label: 'dispersi', node: <>U ∝ 1/r⁶</>},
        ]}
      />
      <Steps
        x={1490}
        y={690}
        t={t}
        op={slot(t, cue(1) - 0.1, cue(4) + 0.1)}
        accent={C.kin}
        title="Ion–dipol: Na⁺ dan air"
        size={26}
        rows={[
          {at: wordOf(1, 'jarak'), label: 'jarak', node: <>r = 0,24 nm</>},
          {at: wordOf(1, 'jarak') + 0.8, label: 'p air', node: <>p = 1,85 D = 6,17 × {ten('−30')} C·m</>},
          {at: cue(2) + 0.2, label: 'rumus', node: <>U = −<Frac n="k e p" d="r²" /> ≈ −1,54 × {ten('−19')} J</>},
          {at: wordOf(2, 'puluh'), label: 'per mol', node: <>U ≈ −93 kJ/mol</>, hl: true},
          {at: wordOf(2, 'termal'), label: 'banding', node: <>≈ 37 k<sub>B</sub>T</>},
          {at: wordOf(3, 'membayar'), label: 'larut', node: <>hidrasi ≈ energi kisi</>},
        ]}
      />
      <Steps
        x={1490}
        y={690}
        t={t}
        op={ramp(t, cue(4) - 0.1, cue(4) + 0.6)}
        accent={C.cyan}
        title="Dipol–dipol: dua molekul air"
        size={26}
        rows={[
          {at: wordOf(4, 'kepala') , label: 'segaris', node: <>U = −<Frac n="2 k p²" d="r³" /></>},
          {at: wordOf(4, 'sembilan'), label: 'hasil', node: <>U ≈ −3,1 × {ten('−20')} J ≈ −19 kJ/mol</>, hl: true},
          {at: wordOf(5, 'dua'), label: 'terukur', node: <>ikatan hidrogen ≈ 20 kJ/mol ✓</>},
          {at: wordOf(6, 'delapan'), label: 'banding', node: <>≈ 8 k<sub>B</sub>T: putus–sambung terus</>, hl: true},
        ]}
      />
    </AbsoluteFill>
  );
};

void AtomBall;
void FONT;
