import React from 'react';
import {AbsoluteFill, interpolateColors} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {Steps, slot} from '../components/elec';
import {Frac, Label, Stage, Sup} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// 13.11 Semikonduktor. A: tingkat energi atom memecah menjadi pita saat N atom mendekat (garis-garis menyebar mulus).
// B: tiga diagram pita: logam (pita teratas terisi sebagian), semikonduktor Si (celah 1,12 eV), isolator (celah lebar).
// C: kisi Si 5×5, satu P (elektron ekstra bergerak), satu B (lubang); 5×10²² / 10¹⁶ = 5×10⁶. D: dioda p–n.
// E: kurva I–V eksponen: 0,60 V → 14 mA, 0,70 V → 0,69 A; 59 mV per dekade (Boltzmann, sama dengan Nernst).
// F: LED λ = 1240/E_g: GaAs 873 nm (IR), GaP 549 nm (hijau), GaN 365 nm (UV); sel surya: foton → pasangan e⁻/lubang.

const ten = (e: number | string) => (
  <>
    10<Sup>{e}</Sup>
  </>
);
const mod = (x: number, m: number) => ((x % m) + m) % m;

export const Semicond: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  const sA = 1 - ramp(t, cue(1) - 0.4, cue(1) + 0.4, EASE_IN_OUT);
  const join = ramp(t, wordOf(0, 'bergabung') - 0.3, wordOf(0, 'pita') + 0.8, EASE_IN_OUT);
  const sB = ramp(t, cue(1) - 0.3, cue(1) + 0.7) * (1 - ramp(t, cue(2) - 0.4, cue(2) + 0.4));
  const sC = ramp(t, cue(2) - 0.3, cue(2) + 0.7) * (1 - ramp(t, cue(4) - 0.4, cue(4) + 0.4));
  const pDop = ramp(t, wordOf(2, 'fosfor') - 0.3, wordOf(2, 'fosfor') + 0.6);
  const bDop = ramp(t, wordOf(2, 'Boron') - 0.3, wordOf(2, 'Boron') + 0.6);
  const diode = ramp(t, cue(3) - 0.2, cue(3) + 0.7);
  const sE = ramp(t, cue(4) - 0.3, cue(4) + 0.7) * (1 - ramp(t, cue(5) - 0.4, cue(5) + 0.4));
  const sF = ramp(t, cue(5) - 0.3, cue(5) + 0.7);
  const solar = ramp(t, cue(6) - 0.2, cue(6) + 0.8);

  // A: tingkat energi atom → pita
  const levels = [
    {y: 300, c: C.cyan},
    {y: 520, c: C.gold},
  ];

  // E: kurva dioda (V 0..0,75 V; I log 0,1 mA..1 A)
  const VT = 0.02569;
  const I0 = 0.014 / Math.exp(0.6 / VT);
  const GX0 = 200;
  const GX1 = 1100;
  const GY0 = 820;
  const GY1 = 270;
  const gx = (v: number) => GX0 + (v / 0.75) * (GX1 - GX0);
  const gy = (I: number) => GY0 - ((Math.log10(Math.max(I, 1e-4)) + 4) / 4) * (GY0 - GY1);
  const ePath = Array.from({length: 150}, (_, k) => {
    const v = 0.473 + (0.236 * k) / 149; // dari 0,1 mA sampai 1 A
    return `${k ? 'L' : 'M'}${gx(v).toFixed(1)},${gy(I0 * Math.exp(v / VT)).toFixed(1)}`;
  }).join(' ');
  const vNow = mix(0.55, 0.7, ramp(t, cue(4) + 0.8, wordOf(4, 'tujuh', 1) + 0.6, EASE_IN_OUT));

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* A: tingkat atom → pita */}
        <g opacity={sA}>
          <Label x={640} y={190} size={24} color={C.muted}>N atom mendekat → tingkat energi melebar menjadi pita</Label>
          {levels.map((lv, j) =>
            Array.from({length: 12}, (_, k) => {
              const spread = (k - 5.5) * mix(0, 9, join);
              return <line key={`${j}${k}`} x1={mix(560, 200, join)} y1={lv.y + spread} x2={mix(720, 1080, join)} y2={lv.y + spread} stroke={lv.c} strokeWidth={mix(4, 2.5, join)} opacity={0.85} />;
            }),
          )}
          {Array.from({length: 8}, (_, k) => {
            const x = mix(640, 220 + k * 120, join);
            return <circle key={k} cx={x} cy={720} r={20} fill={C.heat} opacity={k === 0 ? 1 : join} />;
          })}
          <Label x={mix(640, 1110, join)} y={300} size={22} color={C.cyan} anchor="start" opacity={join}>pita</Label>
          <Label x={mix(640, 1110, join)} y={520} size={22} color={C.gold} anchor="start" opacity={join}>pita</Label>
        </g>

        {/* B: logam – semikonduktor – isolator */}
        <g opacity={sB}>
          {[
            {l: 'logam', gap: 0, fill: 0.5, c: C.gold},
            {l: 'semikonduktor (Si)', gap: 1.12, fill: 0, c: C.cyan},
            {l: 'isolator', gap: 6, fill: 0, c: C.press},
          ].map((b, k) => {
            const x = 220 + k * 330;
            const gapPx = Math.min(300, b.gap * 50);
            const yv = 720;
            const yc = yv - 120 - gapPx;
            return (
              <g key={b.l}>
                <rect x={x} y={yv - 120} width={200} height={120} rx={10} fill={C.pot} opacity={0.75} />
                <rect x={x} y={yc - 120} width={200} height={120} rx={10} fill="none" stroke={C.ink} strokeWidth={2.5} />
                <rect x={x} y={yc - 60} width={200} height={60} rx={6} fill={C.pot} opacity={0.75 * b.fill * 2} />
                {b.gap > 0 ? (
                  <g>
                    <line x1={x + 100} y1={yc + 6} x2={x + 100} y2={yv - 126} stroke={b.c} strokeWidth={2.5} strokeDasharray="6 5" />
                    <Label x={x + 112} y={(yc + yv - 120) / 2} size={22} color={b.c} anchor="start" font="mono">{b.gap === 6 ? 'celah lebar' : '1,12 eV'}</Label>
                  </g>
                ) : null}
                {/* elektron bergerak di logam */}
                {b.fill
                  ? Array.from({length: 6}, (_, q) => <circle key={q} cx={x + 20 + mod(q * 34 + t * 40, 160)} cy={yc - 30 + 8 * Math.sin(t * 3 + q)} r={6} fill="#cfe6ff" />)
                  : null}
                <Label x={x + 100} y={yv + 40} size={24} color={b.c}>{b.l}</Label>
              </g>
            );
          })}
          <Label x={720} y={200} size={22} color={C.muted}>biru = terisi elektron, kotak kosong = pita konduksi</Label>
        </g>

        {/* C: kisi Si dengan doping */}
        <g opacity={sC}>
          {Array.from({length: 25}, (_, k) => {
            const i = k % 5;
            const j = Math.floor(k / 5);
            const x = 260 + i * 130;
            const y = 260 + j * 110;
            const isP = k === 7;
            const isB = k === 17;
            const col = isP ? interpolateColors(pDop, [0, 1], ['#9aa3b5', C.kin]) : isB ? interpolateColors(bDop, [0, 1], ['#9aa3b5', C.work]) : '#9aa3b5';
            return (
              <g key={k}>
                {i < 4 ? <line x1={x + 26} y1={y} x2={x + 104} y2={y} stroke="#6f7aa0" strokeWidth={4} /> : null}
                {j < 4 ? <line x1={x} y1={y + 26} x2={x} y2={y + 84} stroke="#6f7aa0" strokeWidth={4} /> : null}
                <circle cx={x} cy={y} r={26} fill={col} />
                {(() => {
                  const sw = isP ? pDop : isB ? bDop : 0;
                  return (
                    <>
                      <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.head} fontWeight={700} fontSize={20} fill="#0b1022" opacity={1 - sw}>Si</text>
                      <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.head} fontWeight={700} fontSize={22} fill="#0b1022" opacity={sw}>{isP ? 'P' : 'B'}</text>
                    </>
                  );
                })()}
              </g>
            );
          })}
          {/* elektron ekstra dari P mengembara */}
          <g opacity={pDop}>
            <circle cx={520 + 140 * Math.sin(t * 0.9)} cy={370 + 60 * Math.sin(t * 1.3)} r={10} fill={C.pot} stroke="#fff" strokeWidth={2} />
            <Label x={260} y={180} size={24} color={C.kin} anchor="start">P: elektron ekstra (tipe n)</Label>
          </g>
          {/* lubang dari B */}
          <g opacity={bDop}>
            <circle cx={325 + 10 * Math.sin(t * 2)} cy={480} r={11} fill="none" stroke={C.work} strokeWidth={3} strokeDasharray="4 3" />
            <Label x={260} y={790} size={24} color={C.work} anchor="start">B: lubang (tipe p)</Label>
          </g>
        </g>

        {/* D: dioda p–n (di samping kisi) */}
        <g opacity={diode * sC}>
          <rect x={900} y={300} width={110} height={220} fill={C.work} opacity={0.3} />
          <rect x={1010} y={300} width={110} height={220} fill={C.kin} opacity={0.3} />
          <Label x={955} y={280} size={26} color={C.work}>p</Label>
          <Label x={1065} y={280} size={26} color={C.kin}>n</Label>
          {Array.from({length: 6}, (_, k) => {
            const u = mod(t * 0.4 + k / 6, 1);
            return <circle key={k} cx={mix(1120, 900, u)} cy={340 + k * 28} r={6} fill={C.pot} opacity={Math.sin(Math.PI * u)} />;
          })}
          <path d="M930,600 L990,640 L930,680 Z M995,600 L995,680" fill="none" stroke={C.ink} strokeWidth={4} />
          <Label x={1010} y={720} size={22} color={C.muted}>arus satu arah</Label>
        </g>

        {/* E: kurva I–V dioda (skala log) */}
        <g opacity={sE}>
          <line x1={GX0} y1={GY0} x2={GX1 + 20} y2={GY0} stroke={C.faint} strokeWidth={2.5} />
          <line x1={GX0} y1={GY0} x2={GX0} y2={GY1 - 20} stroke={C.faint} strokeWidth={2.5} />
          {[-4, -3, -2, -1, 0].map((e) => (
            <Label key={e} x={GX0 - 12} y={gy(10 ** e)} size={18} color={C.muted} font="mono" anchor="end">{['0,1 mA', '1 mA', '10 mA', '0,1 A', '1 A'][e + 4]}</Label>
          ))}
          {[0.4, 0.5, 0.6, 0.7].map((v) => (
            <Label key={v} x={gx(v)} y={GY0 + 26} size={18} color={C.muted} font="mono">{`${v.toString().replace('.', ',')} V`}</Label>
          ))}
          <path d={ePath} fill="none" stroke={C.gold} strokeWidth={4.5} />
          <circle cx={gx(vNow)} cy={gy(I0 * Math.exp(vNow / VT))} r={10} fill={C.gold} stroke="#0b1022" strokeWidth={3} />
          {[
            {v: 0.6, l: '0,60 V → 14 mA', on: ramp(t, wordOf(4, 'empat') - 0.2, wordOf(4, 'empat') + 0.5)},
            {v: 0.7, l: '0,70 V → 0,69 A', on: ramp(t, wordOf(4, 'tujuh', 1) - 0.2, wordOf(4, 'tujuh', 1) + 0.5)},
          ].map((p) => (
            <g key={p.v} opacity={p.on}>
              <line x1={gx(p.v)} y1={GY0} x2={gx(p.v)} y2={gy(I0 * Math.exp(p.v / VT))} stroke={C.kin} strokeWidth={2} strokeDasharray="5 5" />
              <line x1={GX0} y1={gy(I0 * Math.exp(p.v / VT))} x2={gx(p.v)} y2={gy(I0 * Math.exp(p.v / VT))} stroke={C.kin} strokeWidth={2} strokeDasharray="5 5" />
              <Label x={gx(p.v) - 16} y={gy(I0 * Math.exp(p.v / VT)) - 20} size={22} color={C.kin} anchor="end" font="mono">{p.l}</Label>
            </g>
          ))}
          {/* tangga 59 mV per dekade */}
          {[0, 1, 2].map((k) => {
            const v0 = 0.50 + k * 0.0592;
            return (
              <g key={k} opacity={ramp(t, wordOf(4, 'melipatsepuluhkan') - 0.3 + k * 0.2, wordOf(4, 'melipatsepuluhkan') + 0.3 + k * 0.2)}>
                <line x1={gx(v0)} y1={gy(I0 * Math.exp(v0 / VT))} x2={gx(v0 + 0.0592)} y2={gy(I0 * Math.exp(v0 / VT))} stroke={C.cyan} strokeWidth={2.5} />
                <line x1={gx(v0 + 0.0592)} y1={gy(I0 * Math.exp(v0 / VT))} x2={gx(v0 + 0.0592)} y2={gy(I0 * Math.exp((v0 + 0.0592) / VT))} stroke={C.cyan} strokeWidth={2.5} />
              </g>
            );
          })}
          <Label x={GX0 + 30} y={gy(0.4)} size={22} color={C.cyan} anchor="start" opacity={ramp(t, wordOf(4, 'melipatsepuluhkan') - 0.3, wordOf(4, 'melipatsepuluhkan') + 0.4)}>59 mV per ×10 (sama dengan Nernst)</Label>
        </g>

        {/* F: LED berwarna + sel surya */}
        <g opacity={sF}>
          {[
            {l: 'GaAs', nm: 873, c: '#a33a3a', tag: 'inframerah'},
            {l: 'GaP', nm: 549, c: '#7cff6a', tag: 'hijau'},
            {l: 'GaN', nm: 365, c: '#9b6bff', tag: 'ultraungu'},
          ].map((d, k) => {
            const x = 300 + k * 260;
            const on = ramp(t, wordOf(5, k === 0 ? 'Galium' : k === 1 ? 'fosfida' : 'hijau') - 0.2, wordOf(5, k === 0 ? 'Galium' : k === 1 ? 'fosfida' : 'hijau') + 0.6);
            return (
              <g key={d.l} opacity={k === 2 ? on : 1}>
                <circle cx={x} cy={360} r={110 * on} fill={d.c} opacity={0.18} />
                <path d={`M${x - 36},420 L${x - 36},350 A36,36 0 0 1 ${x + 36},350 L${x + 36},420 Z`} fill={d.c} opacity={0.35 + 0.55 * on} stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />
                <line x1={x - 16} y1={420} x2={x - 16} y2={470} stroke="#c8d0e0" strokeWidth={4} />
                <line x1={x + 16} y1={420} x2={x + 16} y2={480} stroke="#c8d0e0" strokeWidth={4} />
                <Label x={x} y={510} size={26} color={C.ink}>{d.l}</Label>
                <Label x={x} y={544} size={22} color={d.c === '#a33a3a' ? '#e07070' : d.c} font="mono">{`${d.nm} nm`}</Label>
                <Label x={x} y={574} size={20} color={C.muted}>{d.tag}</Label>
              </g>
            );
          })}
          <text x={560} y={228} textAnchor="middle" fontFamily={FONT.head} fontSize={24} fill={C.muted}>λ = 1240 / E<tspan baselineShift="sub" fontSize={16}>g</tspan> (nm, eV): warna ditentukan bahan</text>
          {/* sel surya */}
          <g opacity={solar}>
            <rect x={300} y={690} width={560} height={130} rx={10} fill="#1d2a5a" stroke="#6f7aa0" strokeWidth={3} />
            <line x1={300} y1={755} x2={860} y2={755} stroke={C.gold} strokeWidth={2} strokeDasharray="6 5" />
            {Array.from({length: 4}, (_, k) => {
              const u = mod(t * 0.5 + k / 4, 1);
              const x = 380 + k * 130;
              return (
                <g key={k}>
                  <line x1={x - 60} y1={620} x2={x - 60 + 60 * Math.min(1, u * 2)} y2={620 + 135 * Math.min(1, u * 2)} stroke={C.force} strokeWidth={3} opacity={Math.min(1, u * 10) * (1 - Math.max(0, Math.min(1, (u - 0.45) / 0.1)))} />
                  <circle cx={x} cy={755 - 50 * Math.max(0, u * 2 - 1)} r={7} fill={C.pot} opacity={Math.max(0, Math.min(1, (u - 0.45) / 0.1)) * Math.min(1, (1 - u) * 10)} />
                  <circle cx={x} cy={755 + 50 * Math.max(0, u * 2 - 1)} r={7} fill="none" stroke={C.work} strokeWidth={2.5} opacity={Math.max(0, Math.min(1, (u - 0.45) / 0.1)) * Math.min(1, (1 - u) * 10)} />
                </g>
              );
            })}
            <Label x={580} y={860} size={22} color={C.muted}>sel surya: foton → elektron + lubang, dipisah medan sambungan</Label>
          </g>
        </g>
      </Stage>

      <Steps
        x={1490}
        y={290}
        t={t}
        op={slot(t, 0.3, cue(4) + 0.1)}
        accent={C.cyan}
        title="Pita energi"
        size={26}
        rows={[
          {at: wordOf(0, 'sepuluh'), label: 'Cu : kaca', node: <>hantaran ≈ {ten(20)} ×</>},
          {at: wordOf(1, 'logam'), label: 'logam', node: <>pita teratas terisi sebagian</>},
          {at: wordOf(1, 'celah', 1), label: 'semikonduktor', node: <>celah ≈ 1 eV (Si: 1,12 eV)</>},
          {at: wordOf(2, 'lima'), label: 'doping P', node: <><Frac n={<>5 × {ten(22)}</>} d={<>{ten(16)}</>} /> = 5 × {ten(6)} kali</>, hl: true},
          {at: wordOf(3, 'dioda'), label: 'sambungan p–n', node: <>dioda: satu arah</>},
        ]}
      />
      <Steps
        x={1490}
        y={700}
        t={t}
        op={ramp(t, cue(4) - 0.1, cue(4) + 0.6)}
        accent={C.gold}
        title="Dioda & LED"
        size={26}
        rows={[
          {at: wordOf(4, 'eksponen'), label: 'arus', node: <>I = I₀ e<Sup>V/V<sub>T</sub></Sup>,&nbsp; V<sub>T</sub> = 25,7 mV</>},
          {at: wordOf(4, 'tujuh', 1), label: '0,60 → 0,70 V', node: <>14 mA → 0,69 A</>},
          {at: wordOf(4, 'melipatsepuluhkan'), label: 'per dekade', node: <>V<sub>T</sub> ln 10 = 59 mV</>, hl: true},
          {at: wordOf(5, 'celah'), label: 'LED', node: <>λ = <Frac n="hc" d={<>E<sub>g</sub></>} /> = <Frac n="1240 eV·nm" d={<>E<sub>g</sub></>} /></>},
          {at: wordOf(5, 'hijau'), label: 'GaP', node: <><Frac n="1240" d="2,26" /> ≈ 549 nm (hijau)</>, hl: true},
        ]}
      />
    </AbsoluteFill>
  );
};
