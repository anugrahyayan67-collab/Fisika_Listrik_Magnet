import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {Vec} from '../components/chem';
import {Board, Steps, slot} from '../components/elec';
import {Frac, Label, Stage, Sup} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// 13.2 Gambaran mikroskopik hambatan. A: elektron dipercepat medan (ke kiri, medan ke kanan), menabrak ion, kecepatan
// kembali nol, berulang → grafik v–t gigi gergaji (kecepatan rata-rata = hanyut). B: τ = m/(ne²ρ) ≈ 2,5×10⁻¹⁴ s,
// ℓ = v_F τ ≈ 39 nm ≈ 150 jarak atom (0,256 nm) → deretan atom rapat yang dilewati tanpa tabrakan. C: kuantum —
// gelombang elektron melintas mulus di kisi teratur; ion yang bergetar kuat / pengotor menghamburkannya.

const ten = (e: number | string) => (
  <>
    10<Sup>{e}</Sup>
  </>
);
const LX0 = 140;
const LX1 = 1140;
const LY0 = 200;
const LY1 = 560;
const SP = 90;
const ROWS = Math.floor((LY1 - LY0) / SP) + 1;
const COLS = Math.floor((LX1 - LX0) / SP) + 1;
const PER = 1.25; // detik antartumbukan (diperlambat)
const STEP = 112; // px per siklus

export const MicroR: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  const latIn = ramp(t, -0.2, 0.9);
  const dense = ramp(t, cue(1) - 0.2, cue(1) + 1.2, EASE_IN_OUT) * (1 - ramp(t, cue(2) - 0.3, cue(2) + 0.9, EASE_IN_OUT));
  const quantum = ramp(t, wordOf(2, 'gelombang') - 0.4, wordOf(2, 'gelombang') + 0.9, EASE_IN_OUT);
  const scatter = ramp(t, wordOf(2, 'getaran') - 0.3, wordOf(2, 'getaran') + 0.8);

  // A: gerak klasik — siklus percepat–tabrak
  const t0 = 0.6;
  const tc = Math.max(0, t - t0);
  const cycN = Math.floor(tc / PER);
  const ph = (tc % PER) / PER;
  const total = (cycN + ph * ph) * STEP; // x(t) dalam siklus ∝ ph² (percepatan tetap)
  const span = LX1 - LX0 - 120;
  const xe = LX1 - 60 - (((total % span) + span) % span);
  const fadeWrap = Math.min(1, (xe - LX0 - 30) / 60, (LX1 - 40 - xe) / 60);
  const ye = 380 + 0 * ph;
  const flash = Math.max(0, 1 - ph / 0.18) * (cycN > 0 ? 1 : 0);
  const classic = latIn * (1 - quantum) * (1 - dense);

  // grafik v–t gigi gergaji (jendela 7 detik terakhir)
  const graph = ramp(t, wordOf(0, 'dipercepat') - 0.3, wordOf(0, 'dipercepat') + 0.6) * (1 - ramp(t, cue(2) - 0.3, cue(2) + 0.6));
  const tauMark = ramp(t, wordOf(1, 'waktu') - 0.2, wordOf(1, 'waktu') + 0.6);
  const panels = ramp(t, wordOf(2, 'teratur') - 0.2, wordOf(2, 'teratur') + 0.8);
  const GX0 = 200;
  const GX1 = 1100;
  const GY0 = 860;
  const GH = 170;
  const W = 7;
  const vAt = (s: number) => (s < t0 ? 0 : ((s - t0) % PER) / PER);
  const vPath = Array.from({length: 240}, (_, k) => {
    const s = t - W + (W * k) / 239;
    return `${k ? 'L' : 'M'}${(GX0 + ((GX1 - GX0) * k) / 239).toFixed(1)},${(GY0 - GH * vAt(s)).toFixed(1)}`;
  }).join(' ');
  const avg = ramp(t, wordOf(0, 'jauh') - 0.3, wordOf(0, 'jauh') + 0.6);

  // B: deretan atom rapat — 150 atom dilewati
  const passU = ramp(t, wordOf(1, 'tiga') - 0.6, wordOf(1, 'seratus') + 1.4, EASE_IN_OUT);
  const NAT = 152;
  const DX0 = 170;
  const DSP = 5.9;
  const passed = Math.round(NAT * passU);

  // C: paket gelombang
  // paket bergerak ke kiri dari jauh di luar layar ke jauh di luar layar (pembungkus tak terlihat → tanpa loncatan)
  const wPh = ((((t - (wordOf(2, 'gelombang') - 0.4)) / 8) % 1) + 1) % 1;
  const wx = mix(LX1 + 520, LX0 - 520, wPh);
  const IMP: [number, number] = [LX0 + 6 * SP, LY0 + 2 * SP];

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* kisi ion (bergetar; getaran membesar di baris C) */}
        <g opacity={latIn * (1 - dense)}>
          {Array.from({length: ROWS * COLS}, (_, k) => {
            const i = k % COLS;
            const j = Math.floor(k / COLS);
            const amp = 3 + 7 * scatter * ((i * 7 + j * 3) % 5 === 0 ? 1 : 0.2);
            const x = LX0 + i * SP + amp * Math.sin(t * 6 + k * 1.7);
            const y = LY0 + j * SP + amp * Math.cos(t * 5.3 + k * 2.1);
            const imp = i * SP + LX0 === IMP[0] && j * SP + LY0 === IMP[1];
            return (
              <g key={k}>
                <circle cx={x} cy={y} r={imp ? 22 : 18} fill={imp ? C.gold : C.heat} opacity={imp ? scatter : 0.55} />
                {!imp ? <circle cx={x} cy={y} r={18} fill="none" stroke={C.heat} strokeWidth={2} opacity={0.6} /> : null}
                {imp ? <circle cx={x} cy={y} r={18} fill={C.heat} opacity={0.55 * (1 - scatter)} /> : null}
              </g>
            );
          })}
          <Vec x1={LX0 + 30} y1={LY1 + 50} x2={LX0 + 230} y2={LY1 + 50} color={C.force} w={5} head={13} op={classic} />
          <Label x={LX0 + 250} y={LY1 + 50} size={24} color={C.force} anchor="start" font="serif" italic opacity={classic}>E</Label>
        </g>

        {/* elektron klasik */}
        <g opacity={classic * Math.max(0, fadeWrap)}>
          <circle cx={xe} cy={ye} r={14} fill={C.pot} stroke="#fff" strokeWidth={2.5} />
          <line x1={xe + 16} y1={ye} x2={xe + 16 + 90 * ph} y2={ye} stroke="#9fd4ff" strokeWidth={4} opacity={0.6} strokeLinecap="round" />
          <circle cx={xe} cy={ye} r={20 + 40 * (1 - flash)} fill="none" stroke={C.gold} strokeWidth={4} opacity={flash} />
        </g>

        {/* grafik v–t */}
        <g opacity={graph}>
          <line x1={GX0} y1={GY0} x2={GX1 + 16} y2={GY0} stroke={C.faint} strokeWidth={2.5} />
          <line x1={GX0} y1={GY0} x2={GX0} y2={GY0 - GH - 20} stroke={C.faint} strokeWidth={2.5} />
          <Label x={GX1} y={GY0 + 26} size={22} color={C.muted} font="serif" italic>t</Label>
          <Label x={GX0 - 20} y={GY0 - GH - 10} size={22} color={C.muted} anchor="end">laju</Label>
          <path d={vPath} fill="none" stroke={C.pot} strokeWidth={4} />
          {/* τ: selang antartumbukan pada satu gigi */}
          {(() => {
            const s0 = t - W;
            const kFirst = Math.ceil((s0 - t0) / PER) + 1;
            const ta = t0 + kFirst * PER;
            const xa = GX0 + ((ta - s0) / W) * (GX1 - GX0);
            const xb = xa + (PER / W) * (GX1 - GX0);
            return (
              <g opacity={tauMark}>
                <line x1={xa} y1={GY0 + 16} x2={xb} y2={GY0 + 16} stroke={C.heat} strokeWidth={3} />
                <line x1={xa} y1={GY0 + 6} x2={xa} y2={GY0 + 26} stroke={C.heat} strokeWidth={3} />
                <line x1={xb} y1={GY0 + 6} x2={xb} y2={GY0 + 26} stroke={C.heat} strokeWidth={3} />
                <text x={(xa + xb) / 2} y={GY0 + 30} textAnchor="middle" dominantBaseline="hanging" fontFamily={FONT.serif} fontStyle="italic" fontSize={24} fill={C.heat}>
                  τ
                </text>
              </g>
            );
          })()}
          <g opacity={avg}>
            <line x1={GX0} y1={GY0 - GH / 2} x2={GX1} y2={GY0 - GH / 2} stroke={C.gold} strokeWidth={3} strokeDasharray="10 7" />
            <Label x={GX1 - 10} y={GY0 - GH / 2 - 22} size={22} color={C.gold} anchor="end">rata-rata = kelajuan hanyut</Label>
          </g>
        </g>

        {/* B: deretan atom rapat */}
        <g opacity={dense}>
          {Array.from({length: NAT + 8}, (_, k) => (
            <circle key={k} cx={DX0 + k * DSP} cy={400 + 4 * Math.sin(t * 5 + k * 0.7)} r={2.6} fill={k < passed ? C.heat : '#7d5560'} opacity={k < passed ? 0.95 : 0.6} />
          ))}
          <circle cx={DX0 + passed * DSP + 4 * Math.sin(t * 3)} cy={372 + 5 * Math.sin(t * 2.3)} r={11} fill={C.pot} stroke="#fff" strokeWidth={2} />
          <line x1={DX0} y1={372} x2={DX0 + passed * DSP} y2={372} stroke="#9fd4ff" strokeWidth={3} opacity={0.6} />
          <line x1={DX0} y1={450} x2={DX0 + NAT * DSP} y2={450} stroke={C.gold} strokeWidth={2.5} />
          <line x1={DX0} y1={438} x2={DX0} y2={462} stroke={C.gold} strokeWidth={2.5} />
          <line x1={DX0 + NAT * DSP} y1={438} x2={DX0 + NAT * DSP} y2={462} stroke={C.gold} strokeWidth={2.5} />
          <Label x={DX0 + (NAT * DSP) / 2} y={486} size={28} color={C.gold} font="mono">ℓ ≈ 39 nm</Label>
          <g transform="translate(640 600)">
            <rect x={-210} y={-36} width={420} height={72} rx={36} fill="rgba(10,16,36,0.92)" stroke={C.heat} strokeWidth={2.5} />
            <text x={0} y={2} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontSize={30} fill={C.heat}>
              {`atom dilewati: ${passed}`}
            </text>
          </g>
          <Label x={640} y={300} size={24} color={C.muted}>jarak antaratom tembaga ≈ 0,256 nm</Label>
        </g>

        {/* C: dua panel ringkas di bawah — kisi sempurna vs bergetar/pengotor */}
        <g opacity={panels * quantum}>
          {[0, 1].map((m) => {
            const x0 = m ? 680 : 160;
            return (
              <g key={m}>
                <rect x={x0} y={650} width={460} height={190} rx={18} fill="rgba(10,16,36,0.75)" stroke={m ? C.gold : C.cyan} strokeWidth={2.5} />
                {Array.from({length: 18}, (_, k) => {
                  const i = k % 6;
                  const j = Math.floor(k / 6);
                  const a = m ? 6 * Math.sin(t * 7 + k * 1.9) : 1.5 * Math.sin(t * 6 + k);
                  return <circle key={k} cx={x0 + 60 + i * 68 + a} cy={700 + j * 46 + a * 0.6} r={9} fill={m && k === 8 ? C.gold : C.heat} opacity={0.7} />;
                })}
                {m === 0 ? (
                  <Vec x1={x0 + 420} y1={746} x2={x0 + 40} y2={746} color={C.spr} w={5} head={14} />
                ) : (
                  <>
                    <Vec x1={x0 + 420} y1={746} x2={x0 + 240} y2={746} color={C.spr} w={5} head={14} />
                    <Vec x1={x0 + 236} y1={746} x2={x0 + 150} y2={690} color={C.spr} w={4} head={12} />
                    <Vec x1={x0 + 236} y1={746} x2={x0 + 140} y2={812} color={C.spr} w={4} head={12} />
                  </>
                )}
                <Label x={x0 + 230} y={870} size={22} color={m ? C.gold : C.cyan}>{m ? 'bergetar / pengotor: terhambur' : 'kisi sempurna: lurus terus'}</Label>
              </g>
            );
          })}
        </g>

        {/* C: gelombang elektron */}
        <g opacity={quantum}>
          <path
            d={Array.from({length: 260}, (_, k) => {
              const x = LX0 - 40 + (k / 259) * (LX1 - LX0 + 80);
              const env = Math.exp(-(((x - wx) / 210) ** 2));
              return `${k ? 'L' : 'M'}${x.toFixed(1)},${(LY0 + SP * 2 + 46 * env * Math.sin((x - wx) / 22 + t * 6)).toFixed(1)}`;
            }).join(' ')}
            fill="none"
            stroke={C.spr}
            strokeWidth={5}
          />
          {/* hamburan dari ion bergetar / pengotor */}
          {[0, 1, 2].map((m) => {
            const p = (((t * 0.7 + m / 3) % 1) + 1) % 1;
            return <circle key={m} cx={IMP[0]} cy={IMP[1]} r={30 + 150 * p} fill="none" stroke={C.spr} strokeWidth={3} opacity={scatter * 0.7 * (1 - p)} />;
          })}
          <Label x={640} y={LY1 + 60} size={26} color={C.spr} opacity={quantum * (1 - scatter)}>kisi teratur: gelombang lewat tanpa terhambur</Label>
          <Label x={640} y={LY1 + 60} size={26} color={C.gold} opacity={scatter}>getaran kisi & pengotor menghamburkan</Label>
        </g>
      </Stage>

      <Steps
        x={1490}
        y={250}
        t={t}
        op={1}
        accent={C.pot}
        title="Mengapa ada hambatan?"
        size={28}
        rows={[
          {at: wordOf(0, 'dipercepat'), label: 'antartumbukan', node: <>a = <Frac n="eE" d="m" /></>},
          {at: wordOf(0, 'Tumbukan', 1), label: 'tumbukan', node: <>arah kembali acak</>},
        ]}
      />
      <Steps
        x={1490}
        y={640}
        t={t}
        op={slot(t, cue(1) - 0.1, cue(2) + 0.1)}
        accent={C.heat}
        title="Dari hambat jenis tembaga"
        size={27}
        rows={[
          {at: wordOf(1, 'waktu'), label: 'waktu bebas', node: <>τ = <Frac n="m" d="n e² ρ" /> ≈ 2,5 × {ten('−14')} s</>},
          {at: wordOf(1, 'tiga'), label: 'jalan bebas', node: <>ℓ = v<sub>F</sub> τ ≈ (1,57 × {ten(6)})(2,5 × {ten('−14')}) ≈ 39 nm</>},
          {at: wordOf(1, 'seratus'), label: 'atom', node: <><Frac n="39 nm" d="0,256 nm" /> ≈ 150 atom</>, hl: true},
        ]}
      />
      <Board
        t={t}
        op={ramp(t, cue(2) - 0.1, cue(2) + 0.5)}
        y={660}
        title="Jawaban kuantum"
        accent={C.spr}
        items={[
          {at: wordOf(2, 'mustahil'), node: <>fisika klasik: mustahil</>, color: C.muted},
          {at: wordOf(2, 'gelombang'), node: <>elektron adalah gelombang</>, color: C.spr},
          {at: wordOf(2, 'teratur'), node: <>kisi sempurna: tanpa hamburan</>, color: C.cyan},
          {at: wordOf(2, 'getaran'), node: <>penghambur: getaran kisi & pengotor</>, color: C.gold},
        ]}
      />
    </AbsoluteFill>
  );
};
