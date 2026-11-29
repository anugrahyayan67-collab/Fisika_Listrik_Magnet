import React from 'react';
import {AbsoluteFill} from 'remotion';
import {EASE_IN_OUT, mix, ramp, rand} from '../anim';
import {Bulb, Ion, Steps, slot} from '../components/elec';
import {Frac, Label, Stage} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// 13.10 Sel Galvani. Sel Daniell: Zn (anode, −) | Zn²⁺ ‖ Cu²⁺ | Cu (katode, +); elektron lewat kawat luar Zn → Cu
// menyalakan lampu; jembatan garam (anion ke anode). ΔG = −zFE: −(2)(96 485)(1,10) ≈ −212 kJ/mol; 1 eV/e⁻ ≈ 96,5 kJ/mol
// ≈ 39 RT. Deretan sel 1,1 / 1,5 / 3,7 V. Nernst: E turun 59,2/z mV per dekade Q (grafik), pH meter 59,2 mV/pH.
// Saraf: K⁺ 140 mM dalam, 5 mM luar → −(RT/F) ln 28 ≈ −89 mV (37 °C), terukur ≈ −70 mV.

const mod = (x: number, m: number) => ((x % m) + m) % m;

export const Galvanic: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);

  const sIn = ramp(t, -0.2, 0.9);
  const toInset = ramp(t, cue(3) - 0.4, cue(3) + 1.0, EASE_IN_OUT);
  const cells = ramp(t, cue(3) - 0.1, cue(3) + 0.9) * (1 - ramp(t, cue(4) - 0.3, cue(4) + 0.5));
  const nernst = ramp(t, cue(4) - 0.1, cue(4) + 0.9) * (1 - ramp(t, cue(5) - 0.3, cue(5) + 0.5));
  const nerve = ramp(t, cue(5) - 0.1, cue(5) + 0.9);
  const eFlow = ramp(t, wordOf(0, 'elektron') - 0.3, wordOf(0, 'elektron') + 0.8);

  const zn = (k: number) => {
    const ph = mod(t * 0.18 + rand(k * 3) , 1); // Zn²⁺ lepas dari elektrode Zn lalu menyebar
    return {x: 250 + 30 + 160 * ph + 20 * Math.sin(k + t), y: 520 + rand(k * 7) * 180, op: Math.min(1, ph * 6) * (1 - ph)};
  };

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* sel Daniell */}
        <g opacity={sIn} transform={`translate(${mix(0, 30, toInset)} ${mix(0, 100, toInset)}) scale(${mix(1, 0.42, toInset)})`}>
          <rect x={120} y={220} width={1000} height={600} rx={30} fill="rgba(10,16,36,0.7)" stroke={C.faint} strokeWidth={5} opacity={toInset} />
          {/* gelas kiri ZnSO₄ */}
          <path d="M180,440 L180,760 Q180,780 200,780 L480,780 Q500,780 500,760 L500,440" fill="#9fb4d8" fillOpacity={0.14} stroke="#c8d3f0" strokeWidth={4} />
          {/* gelas kanan CuSO₄ */}
          <path d="M740,440 L740,760 Q740,780 760,780 L1040,780 Q1060,780 1060,760 L1060,440" fill="#2f7fd0" fillOpacity={0.3} stroke="#c8d3f0" strokeWidth={4} />
          {/* jembatan garam */}
          <path d="M420,470 L420,400 Q420,370 450,370 L790,370 Q820,370 820,400 L820,470" fill="none" stroke="#e8e0c8" strokeWidth={34} strokeOpacity={0.35} strokeLinecap="round" />
          <Label x={620} y={340} size={22} color="#e8e0c8">jembatan garam</Label>
          {[0, 1, 2].map((k) => {
            const u = mod(t * 0.12 + k / 3, 1);
            return <circle key={k} cx={mix(800, 440, u)} cy={370} r={7} fill={C.spr} opacity={Math.sin(Math.PI * u)} />;
          })}
          {/* elektrode */}
          <rect x={250} y={400} width={30} height={330} rx={4} fill="#9aa3b5" />
          <rect x={940} y={400} width={30} height={330} rx={4} fill="#c07a45" />
          <Label x={265} y={810} size={26} color="#c8d0e0">Zn (anode, −)</Label>
          <Label x={955} y={810} size={26} color="#e09060">Cu (katode, +)</Label>
          {Array.from({length: 7}, (_, k) => {
            const z = zn(k);
            return <Ion key={k} x={z.x} y={z.y} r={15} label="Zn²⁺" color="#c8d0e0" t={t} op={z.op} />;
          })}
          {Array.from({length: 7}, (_, k) => {
            const ph = mod(t * 0.18 + rand(k * 5 + 9), 1);
            return <Ion key={`c${k}`} x={mix(780, 925, ph)} y={520 + rand(k * 11 + 4) * 180} r={15} label="Cu²⁺" color="#e09060" t={t} op={Math.min(1, ph * 6) * (1 - ph) * (1 - 0.0)} />;
          })}
          {/* kawat luar + lampu + voltmeter */}
          <path d="M265,400 L265,240 L955,240 L955,400" fill="none" stroke="#7f8bb8" strokeWidth={4} />
          <rect x={560} y={210} width={120} height={60} fill={C.bg} />
          <Bulb x={620} y={240} b={0.25 + 0.65 * eFlow} r={30} />
          {Array.from({length: 9}, (_, k) => {
            const u = mod(t * 0.2 + k / 9, 1);
            const L1 = 160;
            const L2 = 690;
            const L3 = 160;
            const d = u * (L1 + L2 + L3);
            const [x, y] = d < L1 ? [265, 400 - d] : d < L1 + L2 ? [265 + (d - L1), 240] : [955, 240 + (d - L1 - L2)];
            return <circle key={k} cx={x} cy={y} r={7} fill={C.pot} opacity={eFlow * Math.min(1, u * 12, (1 - u) * 12)} />;
          })}
          <Label x={620} y={190} size={22} color={C.pot} opacity={eFlow}>e⁻ →</Label>
          <g transform="translate(830 300)">
            <rect x={-70} y={-24} width={140} height={48} rx={12} fill="rgba(10,16,36,0.92)" stroke={C.spr} strokeWidth={2.5} />
            <text x={0} y={2} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontSize={24} fill={C.spr}>1,10 V</text>
          </g>
        </g>

        {/* deretan sel */}
        <g opacity={cells}>
          {[
            {l: 'Daniell', v: 1.1, c: '#e09060'},
            {l: 'alkalin AA', v: 1.5, c: C.gold},
            {l: 'Li-ion', v: 3.7, c: C.cyan},
          ].map((b, k) => (
            <g key={b.l} transform={`translate(${620 + k * 190} 640)`}>
              <rect x={-50} y={-b.v * 70} width={100} height={b.v * 70} rx={12} fill={b.c} opacity={0.75} />
              <rect x={-18} y={-b.v * 70 - 14} width={36} height={14} rx={4} fill={b.c} />
              <Label x={0} y={30} size={22} color={b.c}>{b.l}</Label>
              <Label x={0} y={-b.v * 70 - 40} size={24} color={C.ink} font="mono">{`${b.v.toString().replace('.', ',')} V`}</Label>
            </g>
          ))}
          <Label x={810} y={740} size={24} color={C.muted}>tegangan sel ≈ energi reaksi per muatan</Label>
        </g>

        {/* Nernst + pH meter */}
        <g opacity={nernst}>
          <line x1={560} y1={720} x2={1120} y2={720} stroke={C.faint} strokeWidth={2.5} />
          <line x1={560} y1={720} x2={560} y2={360} stroke={C.faint} strokeWidth={2.5} />
          <Label x={1120} y={750} size={22} color={C.muted} anchor="end">log Q</Label>
          <Label x={548} y={370} size={22} color={C.muted} anchor="end">E</Label>
          <line x1={580} y1={400} x2={1100} y2={680} stroke={C.spr} strokeWidth={4.5} />
          {[0, 1, 2, 3].map((k) => (
            <g key={k}>
              <line x1={620 + k * 130} y1={432 + k * 70} x2={750 + k * 130} y2={432 + k * 70} stroke={C.gold} strokeWidth={2} strokeDasharray="4 4" />
              <line x1={750 + k * 130} y1={432 + k * 70} x2={750 + k * 130} y2={502 + k * 70} stroke={C.gold} strokeWidth={2.5} />
            </g>
          ))}
          <Label x={700} y={660} size={22} color={C.gold} anchor="start" font="mono">turun 59,2/z mV tiap Q ×10</Label>
          {/* elektrode kaca */}
          <g transform="translate(1040 440)">
            <rect x={-14} y={-150} width={28} height={170} rx={14} fill="rgba(200,220,255,0.25)" stroke="#c8d3f0" strokeWidth={3} />
            <circle cx={0} cy={30} r={24} fill="rgba(200,220,255,0.3)" stroke="#c8d3f0" strokeWidth={3} />
            <Label x={0} y={84} size={20} color={C.muted}>pH meter</Label>
          </g>
        </g>

        {/* sel saraf */}
        <g opacity={nerve} transform="translate(-230 0)">
          <rect x={560} y={500} width={560} height={50} fill="#d9a35b" opacity={0.2} />
          {Array.from({length: 15}, (_, k) => (
            <g key={k}>
              <circle cx={575 + k * 38} cy={506} r={8} fill="#e6b873" />
              <circle cx={575 + k * 38} cy={544} r={8} fill="#e6b873" />
            </g>
          ))}
          {Array.from({length: 4}, (_, k) => (
            <Ion key={`o${k}`} x={700 + k * 120 + 10 * Math.sin(t + k)} y={430} r={14} label="K⁺" color={C.work} t={t} />
          ))}
          {Array.from({length: 16}, (_, k) => (
            <Ion key={`i${k}`} x={590 + (k % 8) * 68 + 8 * Math.sin(t * 1.2 + k)} y={600 + Math.floor(k / 8) * 50 + 6 * Math.cos(t + k)} r={14} label="K⁺" color={C.work} t={t} />
          ))}
          <Label x={1140} y={430} size={22} color={C.muted} anchor="start">luar 5 mM</Label>
          <Label x={1140} y={630} size={22} color={C.muted} anchor="start">dalam 140 mM</Label>
          <g transform="translate(840 790)">
            <rect x={-240} y={-30} width={480} height={60} rx={30} fill="rgba(10,16,36,0.92)" stroke={C.gold} strokeWidth={2.5} />
            <text x={0} y={2} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.mono} fontSize={24} fill={C.gold}>Nernst −89 mV · terukur −70 mV</text>
          </g>
        </g>
      </Stage>

      <Steps
        x={1490}
        y={290}
        t={t}
        op={slot(t, 0.3, cue(4) + 0.1)}
        accent={C.gold}
        title="Energi listrik = energi bebas"
        size={27}
        rows={[
          {at: wordOf(1, 'energi'), label: 'hubungan', node: <>ΔG = −z F E</>, hl: true},
          {at: wordOf(2, 'minus'), label: 'Daniell', node: <>ΔG = −(2)(96 485)(1,10) ≈ −212 kJ/mol</>},
          {at: wordOf(2, 'sembilan'), label: '1 V per e⁻', node: <>96,5 kJ/mol ≈ 39 RT</>},
        ]}
      />
      <Steps
        x={1490}
        y={700}
        t={t}
        op={ramp(t, cue(4) - 0.1, cue(4) + 0.6)}
        accent={C.spr}
        title="Persamaan Nernst"
        size={26}
        rows={[
          {at: wordOf(4, 'Nernst'), label: 'Nernst', node: <>E = E° − <Frac n="0,0592 V" d="z" /> log Q</>},
          {at: wordOf(4, 'pH'), label: 'pH meter', node: <>59,2 mV per satuan pH</>},
          {at: wordOf(5, 'seratus'), label: 'saraf', node: <>V = −<Frac n="RT" d="F" /> ln <Frac n="140" d="5" /> ≈ −89 mV</>, hl: true},
          {at: wordOf(5, 'terukur'), label: 'terukur', node: <>≈ −70 mV (dekat)</>},
        ]}
      />
    </AbsoluteFill>
  );
};
