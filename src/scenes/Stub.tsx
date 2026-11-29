import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ramp} from '../anim';
import {Label, Stage} from '../components/primitives';
import {useScene} from '../SceneContext';
import {C} from '../theme';

/** Pengganti sementara untuk adegan yang belum dibuat: judul adegan + denyut halus. */
export const Stub: React.FC = () => {
  const {t, dur} = useScene();
  const op = ramp(t, 0, 0.6) * (1 - ramp(t, dur - 0.8, dur));
  return (
    <AbsoluteFill style={{opacity: op}}>
      <Stage>
        <circle cx={960} cy={480} r={120 + 10 * Math.sin(t * 1.5)} fill="none" stroke={C.faint} strokeWidth={3} strokeDasharray="6 12" />
        <Label x={960} y={480} size={34} color={C.muted}>
          (adegan menyusul)
        </Label>
      </Stage>
    </AbsoluteFill>
  );
};
