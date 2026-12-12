import React from 'react';
import {AbsoluteFill} from 'remotion';
import {accent, beat, ease, ink, mix, out, pop} from '../motion';
import story from '../film.json';

export function Ribbon({size, fold = 1}: {size: number; fold?: number}) {
  const bottom = 120 - 28 * fold;
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 100 120" style={{display: 'block'}}>
      <path
        d={'M0 16Q0 0 16 0H84Q100 0 100 16V115Q100 121 94 118L50 ' + bottom + 'L6 118Q0 121 0 115Z'}
        fill={accent}
      />
      <path d="M0 16Q0 0 16 0H84L0 98Z" fill="#a88aff" />
      <path d={'M0 ' + 98 * fold + 'L84 0H86Q100 0 100 16V27L0 115Z'} fill="#5727d1" opacity={fold} />
      <path d={'M0 ' + 98 * fold + 'L84 0L49 ' + 72 * fold + 'Z'} fill="#e0d4ff" opacity={fold} />
    </svg>
  );
}

export function LogoMorph({frame: f}: {frame: number}) {
  const fold = ease(f, beat.outro + 55, beat.outro + 74);
  const spread = pop(f, beat.outro + 58, beat.lock, 0.45);
  const type = out(f, beat.outro + 65, beat.lock);
  const size = mix(132, 124, spread);
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 30, transform: 'translateY(-6px)'}}>
        <div
          style={{
            transform: 'translateX(' + (1 - spread) * 298 + 'px)',
            filter: 'drop-shadow(0 13px 12px #5224bc19)',
          }}
        >
          <Ribbon size={size} fold={fold} />
        </div>
        <div style={{width: 596, overflow: 'hidden', clipPath: 'inset(0 ' + (1 - type) * 100 + '% 0 0)'}}>
          <div
            style={{
              fontSize: 183,
              fontWeight: 740,
              letterSpacing: -10,
              lineHeight: 1.3,
              color: ink,
              transform: 'translateX(' + -95 * (1 - type) + 'px)',
            }}
          >
            {story.product}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}
