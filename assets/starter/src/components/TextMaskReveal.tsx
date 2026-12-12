import React from 'react';
import {AbsoluteFill} from 'remotion';
import {beat, unit, ease} from '../motion';

// LINE is drawn once. The identical contours cut the aperture in the title plane.
// Zoom into the upright stroke of the I at (1325, 538).
export const glyphs =
  'M1119 441H1168V595H1250V635H1119Z M1300 441H1350V635H1300Z ' +
  'M1377 635V441H1420L1505 555V441H1553V635H1511L1425 520V635Z ' +
  'M1580 441H1719V480H1629V518H1710V556H1629V596H1722V635H1580Z ' +
  'M1798 611A27 27 0 1 1 1744 611A27 27 0 1 1 1798 611Z';
export const zoom = (f: number) => {
  const t = unit(f, beat.portal, beat.portal + 57);
  const scale = Math.exp(4.05 * t * t);
  const aim = ease(f, beat.portal, beat.portal + 38);
  return (
    'translate(' +
    (1325 - 365 * aim) +
    ' ' +
    (538 + 2 * aim) +
    ') scale(' +
    scale +
    ') translate(-1325 -538)'
  );
};

export function TextMaskReveal({frame, children}: {frame: number; children: React.ReactNode}) {
  const active = frame < beat.portal + 57;
  return (
    <>
      {active && (
        <svg width="0" height="0" style={{position: 'absolute'}}>
          <defs>
            <clipPath id="type-aperture">
              <path d={glyphs} transform={zoom(frame)} />
            </clipPath>
          </defs>
        </svg>
      )}
      <AbsoluteFill style={{clipPath: active ? 'url(#type-aperture)' : undefined}}>{children}</AbsoluteFill>
    </>
  );
}
