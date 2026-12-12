import React from 'react';
import {AbsoluteFill} from 'remotion';
import {beat, ease, mix, out, pop, push} from '../motion';
import {glyphs, zoom} from './TextMaskReveal';
import {SmartCursor} from './SmartCursor';
import story from '../film.json';

export function KineticText({frame: f}: {frame: number}) {
  const strike = out(f, 11, 34);
  const settle = ease(f, 40, 75);
  const select = ease(f, 103, 133);
  const target = mix(1097, 1820, select);
  const caret = 1 - ease(f, 8, 15);
  const lineIn = pop(f, 58, 87, 0.56);
  const weight = mix(355, 895, ease(f, 10, 34)) - 55 * settle;
  const opacity = 1 - ease(f, beat.portal - 2, beat.portal + 14);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 80% 95%,#3a176b,#160b28 54%,#0e0a18)'}}>
      <svg width="1920" height="1080" style={{overflow: 'visible'}}>
        <rect
          x="949"
          y={mix(495, 324, out(f, 0, 8))}
          rx="9"
          width="22"
          height={mix(90, 432, out(f, 0, 8))}
          fill="#b28aff"
          opacity={caret}
        />
        <g transform={zoom(f)}>
          <g
            transform={
              'translate(960 538) scale(' +
              mix(2.98 + 1.27 * (1 - strike), 1, settle) +
              ') translate(' +
              mix(-418, -960, settle) +
              ' -538)'
            }
          >
            <text
              x={mix(-505, 75, strike)}
              y="635"
              fontSize="264"
              letterSpacing="-10"
              textLength="535"
              lengthAdjust="spacingAndGlyphs"
              fontWeight={weight}
              fill="white"
              opacity={out(f, 10, 17)}
            >
              {story.headline[0]}
            </text>
          </g>
          <text
            x={mix(1550, 652, out(f, 48, 75))}
            y="635"
            fontSize="264"
            letterSpacing="-10"
            textLength="411"
            lengthAdjust="spacingAndGlyphs"
            fontWeight="820"
            fill="#fff"
            opacity={ease(f, 49, 65)}
          >
            {story.headline[1]}
          </text>
          <g opacity={opacity}>
            <rect x="1097" y="406" width={target - 1097} height="263" rx="10" fill={story.accent} />
            {[1097, target].map((x, i) => (
              <g key={i} opacity={ease(f, 101, 107)}>
                <rect x={x - 3} y="406" width="6" height="263" fill="#c1aaff" />
                <circle cx={x} cy={i ? 669 : 406} r="12" fill="#c1aaff" />
              </g>
            ))}
          </g>
          <path
            d={glyphs}
            style={{filter: 'blur(' + Math.sin(Math.PI * ease(f, 59, 77)) * 3 + 'px)'}}
            fill={'rgb(' + mix(180, 255, select) + ' ' + mix(151, 255, select) + ' 255)'}
            transform={'translate(0 ' + (1 - lineIn) * 350 + ')'}
            opacity={ease(f, 59, 74) * (1 - ease(f, beat.portal - 3, beat.portal + 3))}
          />
        </g>
      </svg>
      <SmartCursor
        x={target + 388 * (1 - ease(f, 77, 102))}
        y={554 + 295 * (1 - ease(f, 77, 102)) - 17 * Math.sin(Math.PI * select)}
        pressed={push(f, 103)}
        size={1.45}
        text={f >= 99}
        alpha={ease(f, 75, 84) * (1 - ease(f, 136, 145))}
      />
    </AbsoluteFill>
  );
}
