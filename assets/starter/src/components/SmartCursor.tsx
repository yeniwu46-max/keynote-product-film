import React from 'react';
import {box, ink, Point} from '../motion';

type CursorProps = Point & {pressed?: number; size?: number; alpha?: number; text?: boolean; tilt?: number};
export function SmartCursor({x, y, pressed = 0, size = 1, alpha = 1, text = false, tilt = 0}: CursorProps) {
  const anchorX = text ? 24 : 6;
  const anchorY = text ? 29 : 5;
  return (
    <svg
      width="52"
      height="64"
      viewBox="0 0 52 64"
      style={{
        ...box(x - anchorX, y - anchorY),
        opacity: alpha,
        overflow: 'visible',
        transformOrigin: anchorX + 'px ' + anchorY + 'px',
        transform: 'rotate(' + tilt + 'deg) scale(' + size * (1 - 0.16 * pressed) + ')',
        filter: 'drop-shadow(1px 3px 3px #15073945)',
      }}
    >
      {text ? (
        <g strokeLinecap="round" fill="none">
          {['white', ink].map((color, i) => (
            <path
              key={color}
              stroke={color}
              strokeWidth={i ? 4 : 8}
              d="M14 4Q24 4 24 12Q24 4 34 4M24 12V46M14 54Q24 54 24 46Q24 54 34 54"
            />
          ))}
        </g>
      ) : (
        <path
          d="M6 5L45 36L28 37L21 55Z"
          strokeLinejoin="round"
          fill="#171320"
          stroke="#fff"
          strokeWidth="4.2"
        />
      )}
    </svg>
  );
}
