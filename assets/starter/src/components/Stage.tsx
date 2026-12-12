import React from 'react';
import {AbsoluteFill} from 'remotion';
import {beat, ease} from '../motion';

// Broad curved surfaces carry the light; no bitmap backgrounds or blur filters.
export function Stage({frame: f}: {frame: number}) {
  const phase = Math.sin((f - 175) / 183);
  const opening = 1 - ease(f, 165, 270);
  const bright = ease(f, beat.pullback, beat.pullback + 63);
  return (
    <AbsoluteFill
      style={{background: 'linear-gradient(125deg,#23114a 2%,#7951e9 46%,#b097ff 77%,#e1d4ff)'}}
    >
      <svg width="1920" height="1080" viewBox="0 0 1920 1080">
        <defs>
          <linearGradient id="silk" x1=".13" y1="1" x2=".63" y2="0">
            <stop stopColor="#281368" />
            <stop offset=".42" stopColor="#6130da" />
            <stop offset=".84" stopColor="#b198ff" />
            <stop offset="1" stopColor="#e1dcff" />
          </linearGradient>
          <linearGradient id="petal" x1=".1" y1=".55" x2=".95" y2=".32">
            <stop stopColor="#f4e9ff" />
            <stop offset=".38" stopColor="#cba2ff" />
            <stop offset=".84" stopColor="#8756ff" />
            <stop offset="1" stopColor="#4917a8" />
          </linearGradient>
          <linearGradient id="shade" x1=".15" y1=".15" x2=".55" y2=".7">
            <stop stopColor="#ded9ff" />
            <stop offset=".46" stopColor="#9377ff" />
            <stop offset="1" stopColor="#5326d7" />
          </linearGradient>
        </defs>
        <g transform={'translate(' + (phase * 100 - opening * 125) + ' ' + phase * 50 + ')'}>
          <path
            d="M-540 1380C640 660 179 446 1070 -304L2194 -337C509 577 1214 772 -540 1580Z"
            fill="url(#silk)"
          />
          <path
            d="M-512 1573C1059 744 864 -136 2150 -119C1536 406 1678 1301 -512 1573Z"
            fill="url(#petal)"
          />
        </g>
        <g transform={'translate(' + -phase * 117 + ' ' + -phase * 66 + ')'}>
          <path d="M-112 1405C1589 1111 834 356 2341 -177L2383 1600H-112Z" fill="url(#shade)" />
          <path d="M651 1495C1474 1232 1872 441 2305 516L2305 1570Z" fill="url(#petal)" />
        </g>
      </svg>
      <AbsoluteFill
        style={{
          background: 'linear-gradient(170deg,#faf9ff 10%,#e7dcff 75%,#c9b0ff)',
          opacity: bright * 0.94,
        }}
      />
    </AbsoluteFill>
  );
}
