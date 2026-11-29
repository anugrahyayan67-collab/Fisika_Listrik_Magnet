import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp} from '../anim';
import {Charge as Pt, Steps, Tag, slot} from '../components/elec';
import {Formula, Frac, Glow, Label, Stage, Sub, Sup} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// 12.1 Terkuantisasi dan kekal: q = ne (tangga), Contoh 12.1 (−1 µC, −50 nC), 12.2 (3 g tembaga: hampir netral),
// 12.3 (elektrolisis 1 g Cu → 3,04 × 10³ C). Angka: AUDIT.

const ten = (e: number | string) => (
  <>
    10<Sup>{e}</Sup>
  </>
);

export const Quantize: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const sA = slot(t, -0.2, cue(2) + 0.1);
  const sB = slot(t, cue(2) - 0.1, cue(4) + 0.1);
  const sC = slot(t, cue(4) - 0.1, cue(7) + 0.1);
  const sD = ramp(t, cue(7) - 0.1, cue(7) + 0.6);

  // A: elektron jatuh satu per satu; q turun bertingkat (tangga)
  const nDrop = Math.max(0, (t - cue(0) - 1.2) / 1.1);
  const nInt = Math.min(7, Math.floor(nDrop));
  const stair = Array.from({length: 8}, (_, k) => [300 + k * 92, 300 + k * 62] as [number, number]);

  // C: kepingan tembaga + skala "empat dari sepuluh triliun"
  const frac = ramp(t, cue(6) + 0.2, cue(6) + 1.6);

  // D: elektrolisis — ion Cu²⁺ menuju katode, endapan menebal
  const dep = ramp(t, cue(7) + 0.5, dur - 1);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* A: tangga muatan */}
        <g opacity={sA}>
          <line x1={240} y1={260} x2={240} y2={840} stroke={C.faint} strokeWidth={3} />
          <line x1={240} y1={260} x2={1020} y2={260} stroke={C.faint} strokeWidth={3} />
          <Label x={225} y={250} size={26} color={C.muted} anchor="end">
            q = 0
          </Label>
          <Label x={1020} y={225} size={26} color={C.muted} anchor="end">
            n (elektron)
          </Label>
          {stair.map((s, k) => {
            const on = ramp(t, cue(0) + 1.2 + k * 1.1, cue(0) + 1.6 + k * 1.1);
            if (k === 0) return null;
            const p0 = stair[k - 1];
            return (
              <g key={k} opacity={on}>
                <path d={`M${p0[0]},${p0[1]} H${s[0]} V${s[1]}`} fill="none" stroke={C.pot} strokeWidth={5} />
                <Label x={s[0] - 45} y={s[1] + 28} size={22} color={C.pot} font="mono">
                  {`−${k}e`}
                </Label>
              </g>
            );
          })}
          {Array.from({length: 8}, (_, k) => {
            const ph = nDrop - k;
            if (ph < -0.5 || ph > 1.2) return null;
            const y = mix(140, stair[Math.min(k + 1, 7)][1] - 30, Math.min(1, Math.max(0, ph)));
            return <Pt key={k} x={stair[Math.min(k + 1, 7)][0] - 45} y={y} r={14} sign={-1} t={t} op={Math.min(1, (ph + 0.5) * 2) * (1 - Math.max(0, ph - 0.9) * 3)} />;
          })}
          <Tag x={1400} y={640} text={`q = −${nInt} e`} color={C.pot} op={ramp(t, cue(1), cue(1) + 0.5)} size={30} />
          <Label x={1400} y={720} size={26} color={C.muted} opacity={ramp(t, wordOf(1, 'negatif'), wordOf(1, 'negatif') + 0.5)}>
            n bulat: tidak ada setengah elektron
          </Label>
        </g>

        {/* B: bola logam −1 µC, lalu balon −50 nC */}
        <g opacity={sB}>
          {(() => {
            const bal = ramp(t, cue(3) - 0.2, cue(3) + 0.6);
            return (
              <g>
                <g opacity={1 - bal}>
                  <Glow x={420} y={470} r={280} color="pot" opacity={0.5} />
                  <circle cx={420} cy={470} r={150} fill="#2a3a6e" stroke="#c8cfe6" strokeWidth={4} />
                  <ellipse cx={370} cy={410} rx={50} ry={24} fill="#fff" opacity={0.15} transform="rotate(-30 370 410)" />
                  {Array.from({length: 40}, (_, k) => {
                    const a = k * 2.399;
                    const rr = 140 * Math.sqrt((k + 0.5) / 40);
                    return <circle key={k} cx={420 + rr * Math.cos(a + t * 0.2)} cy={470 + rr * Math.sin(a + t * 0.2)} r={5} fill={C.pot} opacity={0.5 + 0.5 * Math.sin(t * 3 + k)} />;
                  })}
                  <Label x={420} y={680} size={30} color={C.pot} font="mono">−1,0 μC</Label>
                </g>
                <g opacity={bal}>
                  <Glow x={420} y={430} r={260} color="heat" opacity={0.3} />
                  <ellipse cx={420} cy={430} rx={120} ry={150} fill="#d64a63" stroke="#fff" strokeOpacity={0.4} strokeWidth={3} transform={`rotate(${4 * Math.sin(t * 1.3)} 420 600)`} />
                  <path d={`M420,580 q-10,40 ${10 * Math.sin(t * 2)},90`} fill="none" stroke={C.muted} strokeWidth={2} />
                  {Array.from({length: 14}, (_, k) => (
                    <circle key={k} cx={420 + 100 * Math.cos(k * 0.45 + 0.4)} cy={430 + 125 * Math.sin(k * 0.45 + 0.4) * -1} r={5} fill={C.pot} opacity={0.6 + 0.4 * Math.sin(t * 3 + k)} />
                  ))}
                  <Label x={420} y={700} size={30} color={C.pot} font="mono">−50 nC</Label>
                </g>
              </g>
            );
          })()}
        </g>

        {/* C: tembaga hampir netral */}
        <g opacity={sC}>
          <Glow x={520} y={470} r={300} color="kin" opacity={0.35} />
          <circle cx={520} cy={470} r={170} fill="#b8733a" stroke="#ffd2a1" strokeWidth={5} />
          <circle cx={520} cy={470} r={140} fill="none" stroke="#ffd2a1" strokeOpacity={0.4} strokeWidth={3} />
          <ellipse cx={470} cy={410} rx={60} ry={28} fill="#fff" opacity={0.15} transform={`rotate(-30 470 410)`} />
          <Label x={520} y={470} size={44} color="#fff2e0" weight={700}>
            3,0 g Cu
          </Label>
          {Array.from({length: 18}, (_, k) => {
            const a = (k / 18) * Math.PI * 2 + t * 0.4;
            return <Pt key={k} x={520 + 205 * Math.cos(a)} y={470 + 205 * Math.sin(a)} r={9} sign={-1} t={t} glow={false} op={0.8} />;
          })}
          <g opacity={frac}>
            <rect x={240} y={730} width={560} height={26} rx={13} fill="#1b2550" stroke={C.faint} strokeWidth={2} />
            <rect x={240} y={730} width={3} height={26} fill={C.heat} />
            <Label x={520} y={800} size={26} color={C.heat}>
              hilang ≈ 4 dari 10 triliun elektron
            </Label>
          </g>
        </g>

        {/* D: elektrolisis */}
        <g opacity={sD}>
          <rect x={300} y={330} width={520} height={440} rx={20} fill="rgba(58,168,255,0.12)" stroke={C.water} strokeOpacity={0.6} strokeWidth={3} />
          <rect x={360} y={260} width={28} height={420} fill="#9aa4c4" />
          <rect x={360 + 28} y={300} width={12 * dep} height={380} fill="#c97b3e" />
          <Label x={374} y={232} size={24} color={C.pot}>
            katode (−)
          </Label>
          {Array.from({length: 9}, (_, k) => {
            const ph = (((t * 0.18 + k * 0.111) % 1) + 1) % 1;
            const x = mix(780, 400 + 12 * dep, ph);
            const y = 380 + ((k * 47) % 360);
            const f = Math.min(1, ph * 6) * (1 - ph);
            return (
              <g key={k} opacity={f}>
                <circle cx={x} cy={y} r={20} fill="#3aa5a0" stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />
                <text x={x} y={y + 1} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.head} fontWeight={700} fontSize={15} fill="#04121a">
                  Cu²⁺
                </text>
              </g>
            );
          })}
          {Array.from({length: 6}, (_, k) => {
            const ph = (((t * 0.5 + k / 6) % 1) + 1) % 1;
            return <Pt key={k} x={374} y={mix(200, 640, ph)} r={8} sign={-1} t={t} glow={false} op={Math.min(1, ph * 6) * (1 - ph) * ramp(t, wordOf(8, 'dua'), wordOf(8, 'dua') + 0.5)} />;
          })}
          <Label x={560} y={820} size={30} color={C.ink} font="mono" opacity={ramp(t, wordOf(8, 'dua'), wordOf(8, 'dua') + 0.6)}>
            Cu²⁺ + 2e⁻ → Cu
          </Label>
        </g>
      </Stage>

      <Formula x={1400} y={330} p={slot(t, cue(0) + 0.3, cue(2) + 0.1)} accent={C.pot} size={52} caption="muatan elementer">
        e = 1,602 × {ten('−19')} C
      </Formula>
      <Formula x={1400} y={500} p={slot(t, cue(1) - 0.1, cue(2) + 0.1)} accent={C.pot} size={58}>
        q = n e
      </Formula>

      <Steps
        x={1230}
        y={440}
        t={t}
        op={sB}
        accent={C.pot}
        title="Contoh: menghitung elektron"
        rows={[
          {at: cue(2) + 0.3, node: <>q = −1,0 μC</>},
          {at: wordOf(2, 'bagi'), node: <>N = <Frac n={<>|q|</>} d="e" /> = <Frac n={<>1,0 × {ten('−6')} C</>} d={<>1,602 × {ten('−19')} C</>} /></>},
          {at: wordOf(2, 'enam'), node: <>N ≈ 6,2 × {ten(12)} elektron berlebih</>, hl: true},
          {at: cue(3) + 0.2, node: <>balon: q = −50 nC</>},
          {at: wordOf(3, 'pembagian'), node: <>N = <Frac n={<>50 × {ten('−9')} C</>} d="e" /></>},
          {at: wordOf(3, 'tiga'), node: <>N ≈ 3,1 × {ten(11)} elektron</>, hl: true},
        ]}
      />
      <Steps
        x={1350}
        y={440}
        t={t}
        op={sC}
        accent={C.kin}
        title="Betapa netralnya benda"
        size={32}
        rows={[
          {at: cue(4) + 0.2, node: <>atom = <Frac n="3,0 g" d="63,55 g/mol" /> × 6,022 × {ten(23)}/mol</>},
          {at: wordOf(4, 'Avogadro'), node: <>≈ 2,84 × {ten(22)} atom</>},
          {at: cue(5) + 0.2, node: <>elektron = 29 × atom ≈ 8,2 × {ten(23)}</>},
          {at: wordOf(5, 'minus'), node: <>Q<Sub>e</Sub> = −N<Sub>e</Sub> e ≈ −1,3 × {ten(5)} C</>, hl: true},
          {at: cue(6) + 0.3, node: <>+50 nC: hilang 3,1 × {ten(11)} elektron</>},
          {at: wordOf(6, 'empat'), node: <>fraksi = <Frac n={<>3,1 × {ten(11)}</>} d={<>8,2 × {ten(23)}</>} /> ≈ 4 × {ten('−13')}</>, hl: true},
        ]}
      />
      <Steps
        x={1370}
        y={380}
        t={t}
        op={sD}
        accent={C.work}
        title="Muatan dalam elektrolisis"
        rows={[
          {at: cue(7) + 0.3, node: <>n = <Frac n="1,00 g" d="63,55 g/mol" /></>},
          {at: wordOf(7, 'nol'), node: <>n ≈ 0,01574 mol Cu</>},
          {at: wordOf(8, 'Faraday'), node: <>Q = 2 n F = 2 × 0,01574 × 96 485</>},
          {at: cue(9) + 0.2, node: <>Q ≈ 3,04 × {ten(3)} C</>, hl: true},
        ]}
      />
      <Formula x={1370} y={700} p={ramp(t, wordOf(9, 'kelipatan') - 0.2, wordOf(9, 'kelipatan') + 0.6)} accent={C.gold} size={44} caption="terkuantisasi dan kekal">
        q = n e,&nbsp;&nbsp; ΣQ = tetap
      </Formula>
    </AbsoluteFill>
  );
};
