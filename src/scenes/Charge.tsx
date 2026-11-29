import React from 'react';
import {AbsoluteFill, interpolateColors} from 'remotion';
import {BACK, EASE_IN_OUT, mix, ramp} from '../anim';
import {Board, Charge as Pt, Head, Tag, slot} from '../components/elec';
import {Glow, Label, Stage} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C, FONT} from '../theme';

// 12.1 Dua jenis muatan: penggaris & kertas → dua penggaris saling tolak → kaca(+) menarik penggaris(−)
// → isi atom (+e, 0, −e) → tembaga 29 p / 29 e = 0 C → gesekan memindahkan elektron → aturan tarik-tolak.

const Ruler: React.FC<{x: number; y: number; rot: number; col: string; label?: string}> = ({x, y, rot, col, label}) => (
  <g transform={`translate(${x},${y}) rotate(${rot})`}>
    <rect x={-16} y={0} width={32} height={260} rx={8} fill={col} opacity={0.9} stroke="#fff" strokeOpacity={0.35} strokeWidth={2} />
    {Array.from({length: 9}, (_, k) => (
      <line key={k} x1={-16} y1={20 + k * 26} x2={-4} y2={20 + k * 26} stroke="#fff" strokeOpacity={0.5} strokeWidth={2} />
    ))}
    {label ? (
      <text x={0} y={210} textAnchor="middle" dominantBaseline="central" fontFamily={FONT.head} fontWeight={700} fontSize={30} fill="#fff">
        {label}
      </text>
    ) : null}
  </g>
);

export const Charge: React.FC = () => {
  const {t, cue, wordOf, dur} = useScene();
  const out = 1 - ramp(t, dur - 0.9, dur - 0.1, EASE_IN_OUT);
  const sA = slot(t, -0.2, cue(1) + 0.2);
  const sB = slot(t, cue(1) - 0.1, cue(3) + 0.1);
  const sC = slot(t, cue(3) - 0.1, cue(6) + 0.1);
  const sD = slot(t, cue(6) - 0.1, cue(7) + 0.1);
  const sE = ramp(t, cue(7) - 0.1, cue(7) + 0.6);

  // A: penggaris mendekati sobekan kertas; kertas melompat sebelum tersentuh
  const rx = mix(1500, 1000, ramp(t, 0.3, cue(0) + 2.5, EASE_IN_OUT));
  const lift = ramp(t, wordOf(0, 'sebelum') - 0.4, wordOf(0, 'sebelum') + 0.8, BACK);

  // B: dua penggaris tergantung; sudut menjauh, lalu penggaris kanan diganti kaca (+) → saling tarik
  const repel = ramp(t, cue(1) + 0.8, cue(1) + 2.2, BACK);
  const glass = ramp(t, cue(2) - 0.2, cue(2) + 0.8);
  const attract = ramp(t, cue(2) + 0.9, cue(2) + 2.2, BACK);
  const angL = mix(14 * repel, -5, attract) + 1.2 * Math.sin(t * 2.1);
  const angR = mix(-14 * repel, 5, attract) + 1.2 * Math.sin(t * 2.1 + 1);

  // C: atom (proton, neutron, elektron)
  const nuc = ramp(t, cue(3) + 0.2, cue(3) + 1.2, BACK);
  const cnt29 = Math.round(29 * ramp(t, cue(4) + 0.3, cue(4) + 3.2));
  const zero = ramp(t, cue(5) - 0.1, cue(5) + 0.7, BACK);

  // D: gesekan — elektron menyeberang dari rambut ke penggaris
  const rub = t - cue(6);
  const moved = ramp(t, cue(6) + 0.6, cue(6) + 4.5);

  return (
    <AbsoluteFill style={{opacity: out}}>
      <Stage>
        {/* A */}
        <g opacity={sA} transform="translate(600 470) scale(1.3) translate(-1060 -520)">
          <Glow x={rx} y={420} r={260} color="pot" opacity={0.4} />
          <Ruler x={rx} y={220} rot={0} col={C.pot} label="−" />
          {Array.from({length: 9}, (_, k) => {
            const bx = 860 + (k % 5) * 70 + (k > 4 ? 35 : 0);
            const near = Math.max(0, 1 - Math.abs(bx - rx) / 260);
            const y0 = 760 - (k > 4 ? 30 : 0);
            const y = y0 - lift * near * (200 + 40 * Math.sin(k * 1.7)) + 6 * Math.sin(t * 3 + k);
            return <rect key={k} x={bx - 16} y={y - 8} width={32} height={18} rx={3} fill="#e9edf8" opacity={0.92} transform={`rotate(${15 * Math.sin(k * 2.3 + t * 2)} ${bx} ${y})`} />;
          })}
          <line x1={760} y1={790} x2={1360} y2={790} stroke={C.faint} strokeWidth={3} />
          <Label x={1110} y={840} size={26} color={C.muted} opacity={lift}>
            kertas terangkat sebelum tersentuh
          </Label>
        </g>

        {/* B */}
        <g opacity={sB} transform="translate(620 250) scale(1.4) translate(-960 -190)">
          <line x1={760} y1={190} x2={1160} y2={190} stroke={C.faint} strokeWidth={6} strokeLinecap="round" />
          <line x1={900} y1={190} x2={900 + 300 * Math.sin((-angL * Math.PI) / 180)} y2={190 + 300 * Math.cos((angL * Math.PI) / 180)} stroke={C.muted} strokeWidth={2} />
          <line x1={1020} y1={190} x2={1020 + 300 * Math.sin((-angR * Math.PI) / 180)} y2={190 + 300 * Math.cos((angR * Math.PI) / 180)} stroke={C.muted} strokeWidth={2} />
          <g transform={`rotate(${angL} 900 190)`}>
            <Ruler x={900} y={300} rot={0} col={C.pot} label="−" />
          </g>
          <g transform={`rotate(${angR} 1020 190)`}>
            <g opacity={1 - glass}>
              <Ruler x={1020} y={300} rot={0} col={C.pot} label="−" />
            </g>
            <g opacity={glass}>
              <Ruler x={1020} y={300} rot={0} col={'#d65a72'} label="+" />
            </g>
          </g>
          {/* panah gaya: menjauh (sejenis) lalu mendekat (berlainan) */}
          {(() => {
            const yA = 470;
            const xl = 900 - 300 * Math.sin((angL * Math.PI) / 180) * 0.75;
            const xr = 1020 - 300 * Math.sin((angR * Math.PI) / 180) * 0.75;
            const pr = repel * (1 - attract);
            return (
              <g>
                <g opacity={pr}>
                  <line x1={xl - 30} y1={yA} x2={xl - 110} y2={yA} stroke={C.force} strokeWidth={5} />
                  <Head x={xl - 115} y={yA} ang={180} color={C.force} s={12} />
                  <line x1={xr + 30} y1={yA} x2={xr + 110} y2={yA} stroke={C.force} strokeWidth={5} />
                  <Head x={xr + 115} y={yA} ang={0} color={C.force} s={12} />
                </g>
                <g opacity={attract}>
                  <line x1={xl + 24} y1={yA} x2={xl + 60} y2={yA} stroke={C.force} strokeWidth={5} />
                  <Head x={xl + 64} y={yA} ang={0} color={C.force} s={12} />
                  <line x1={xr - 24} y1={yA} x2={xr - 60} y2={yA} stroke={C.force} strokeWidth={5} />
                  <Head x={xr - 64} y={yA} ang={180} color={C.force} s={12} />
                </g>
              </g>
            );
          })()}
          <Tag x={960} y={560} text="sejenis: tolak" color={C.force} op={repel * (1 - glass)} />
          <Tag x={960} y={560} text="kaca (+) & plastik (−): tarik" color={C.force} op={attract} />
        </g>

        {/* C: atom */}
        <g opacity={sC}>
          <g transform="translate(600 500) scale(1.7) translate(-700 -480)">
          <Glow x={700} y={480} r={300} color="heat" opacity={0.3} />
          {[0, 1, 2].map((k) => (
            <ellipse key={k} cx={700} cy={480} rx={260} ry={95} fill="none" stroke={C.pot} strokeOpacity={0.3} strokeWidth={2} transform={`rotate(${k * 60 + t * 6} 700 480)`} />
          ))}
          {Array.from({length: 7}, (_, k) => {
            const a = (k / 7) * Math.PI * 2;
            const rr = 34 * nuc * (k % 2 ? 1 : 0.6);
            return <Pt key={k} x={700 + rr * Math.cos(a + t * 0.3)} y={480 + rr * Math.sin(a + t * 0.3)} r={20} sign={k % 2 ? 1 : 0} t={t} op={nuc} glow={false} />;
          })}
          {[0, 1, 2].map((k) => {
            const a = t * (1.1 + 0.2 * k) + k * 2.1;
            const x = 260 * Math.cos(a);
            const y = 95 * Math.sin(a);
            const th = ((k * 60 + t * 6) * Math.PI) / 180;
            return <Pt key={`e${k}`} x={700 + x * Math.cos(th) - y * Math.sin(th)} y={480 + x * Math.sin(th) + y * Math.cos(th)} r={14} sign={-1} t={t} op={nuc} />;
          })}
          </g>
          <g opacity={ramp(t, cue(4), cue(4) + 0.5)}>
            <rect x={380} y={790} width={440} height={64} rx={32} fill="rgba(10,16,36,0.85)" stroke={interpolateColors(Math.min(1, Math.max(0, zero)), [0, 1], [C.faint, C.gold])} strokeWidth={2.5} />
            <Label x={700} y={822} size={30} color={C.ink} font="mono" anchor="end">
              {`${cnt29} p⁺ · ${cnt29} e⁻ →`}
            </Label>
            <Label x={716} y={822} size={30} color={C.ink} font="mono" anchor="start" opacity={1 - Math.min(1, Math.max(0, zero))}>…</Label>
            <Label x={716} y={822} size={30} color={C.gold} font="mono" anchor="start" opacity={Math.min(1, Math.max(0, zero))}>0 C</Label>
          </g>
        </g>
        {/* D: gesekan */}
        <g opacity={sD} transform="translate(690 470) scale(1.35) translate(-930 -450)">
          {Array.from({length: 14}, (_, k) => (
            <path key={k} d={`M${560 + k * 18},560 C${550 + k * 18},${470} ${580 + k * 18 + 10 * Math.sin(t * 3 + k)},${400} ${565 + k * 18},${330}`} fill="none" stroke="#d9a35b" strokeWidth={4} opacity={0.8} />
          ))}
          <Label x={660} y={610} size={26} color={C.heat} opacity={moved}>
            rambut: kurang elektron (+)
          </Label>
          <g transform={`translate(${mix(0, -30, 0.5 + 0.5 * Math.sin(rub * 6))} 0)`}>
            <rect x={1040} y={330} width={60} height={240} rx={10} fill={C.pot} opacity={0.85} />
          </g>
          <Label x={1070} y={610} size={26} color={C.pot} opacity={moved}>
            penggaris: lebih elektron (−)
          </Label>
          {Array.from({length: 8}, (_, k) => {
            const u = ramp(t, cue(6) + 0.6 + k * 0.4, cue(6) + 1.6 + k * 0.4, EASE_IN_OUT);
            const x = mix(700, 1070, u);
            const y = 380 + k * 22 - 60 * Math.sin(Math.PI * u);
            return <Pt key={k} x={x} y={y} r={11} sign={-1} t={t} op={ramp(t, cue(6) + 0.3, cue(6) + 0.7)} />;
          })}
        </g>
        {/* E: aturan */}
        <g opacity={sE} transform="translate(620 480) scale(1.1) translate(-960 -480)">
          {[0, 1].map((k) => {
            const cx = k ? 1240 : 680;
            const d = k ? 70 - 8 * Math.sin(t * 2) : 80 + 10 * Math.sin(t * 2);
            return (
              <g key={k}>
                <rect x={cx - 230} y={330} width={460} height={300} rx={26} fill="rgba(10,16,36,0.85)" stroke={C.force} strokeOpacity={0.5} strokeWidth={2} />
                <Pt x={cx - d} y={460} r={34} sign={1} t={t} />
                <Pt x={cx + d} y={460} r={34} sign={k ? -1 : 1} t={t} />
                {k ? (
                  <>
                    <Head x={cx - d + 60} y={460} ang={0} color={C.force} s={13} />
                    <Head x={cx + d - 60} y={460} ang={180} color={C.force} s={13} />
                  </>
                ) : (
                  <>
                    <Head x={cx - d - 60} y={460} ang={180} color={C.force} s={13} />
                    <Head x={cx + d + 60} y={460} ang={0} color={C.force} s={13} />
                  </>
                )}
                <Label x={cx} y={580} size={32} color={C.force} weight={700}>
                  {k ? 'berlainan: tarik' : 'sejenis: tolak'}
                </Label>
              </g>
            );
          })}
        </g>
      </Stage>
      <Board
        t={t}
        op={ramp(t, 0.2, 0.9)}
        title="Catatan: muatan listrik"
        accent={C.heat}
        items={[
          {at: wordOf(0, 'gosok'), node: <>digosok → benda bermuatan</>, color: C.heat},
          {at: wordOf(1, 'menolak'), node: <>sejenis: tolak-menolak</>, color: C.force},
          {at: wordOf(2, 'menarik'), node: <>berlainan: tarik-menarik</>, color: C.force},
          {at: wordOf(3, 'proton'), node: <>proton +e · neutron 0 · elektron −e</>, color: C.pot},
          {at: cue(4) + 0.3, node: <>Cu netral: 29 p⁺ dan 29 e⁻</>, color: C.kin},
          {at: cue(5), node: <>(+29e) + (−29e) = 0 C</>, color: C.ink},
          {at: wordOf(6, 'menerima'), node: <>gesekan: elektron pindah, inti tetap</>, color: C.pot},
          {at: cue(7) + 0.3, node: <>hanya ada dua jenis muatan</>, color: C.gold},
        ]}
      />
    </AbsoluteFill>
  );
};
