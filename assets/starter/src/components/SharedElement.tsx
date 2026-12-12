import React from 'react';
import {accent, beat, box, ease, ink, mix, out, pop} from '../motion';
import {Icon} from './Icon';
import {source} from './FloatingWindow';
import story from '../film.json';

// The source and the card have separate, fixed line breaks. A single opaque
// selection surface unfolds into the card before the horizontal flight.
export function SharedElement({frame: f}: {frame: number}) {
  const unfold = ease(f, beat.lift, beat.lift + 30);
  const travel = ease(f, beat.lift + 11, beat.arrive);
  const arch = Math.sin(Math.PI * travel);
  const land = pop(f, beat.arrive - 16, beat.arrive + 19, 1.8) - 1;
  const dock = ease(f, beat.outro, beat.outro + 42);
  const close = ease(f, beat.outro + 21, beat.outro + 55);
  const fill = ease(f, beat.outro + 10, beat.outro + 35);
  const illuminate = ease(f, beat.arrive - 12, beat.arrive + 7);
  const titleIn = out(f, beat.lift + 9, beat.lift + 33);
  const x = mix(mix(source.x + source.width / 2 - 6, 1307, travel), 782, dock);
  const y = mix(mix(source.y, 363, travel) - 74 * arch, 312, dock);
  const width = mix(mix(source.width, 490, unfold), 157, close);
  const height = mix(mix(70, 275, unfold), 188, close);
  const angle = Math.sin(dock * Math.PI) * 7 - arch * 4.8;
  const scale = 1 + 0.065 * arch - 0.025 * land * ease(f, beat.arrive - 20, beat.arrive - 11);
  return (
    <div
      style={{
        ...box(x - width / 2, y - height / 2, width, height),
        borderRadius: mix(8, 24, unfold),
        overflow: 'hidden',
        background: '#fff',
        opacity: 1,
        transform:
          'perspective(1600px) rotate(' +
          angle +
          'deg) rotateY(' +
          (arch * 14 + Math.sin(close * Math.PI) * 48) +
          'deg) scale(' +
          scale +
          ')',
        boxShadow:
          '0 ' +
          (4 + 23 * arch) +
          'px ' +
          (14 + 43 * arch) +
          'px rgba(43,22,100,' +
          unfold * (0.08 + 0.23 * arch) +
          ')',
      }}
    >
      <div style={{...box(0, 0, '100%', '100%'), opacity: 1 - unfold, background: '#dfd5ff'}} />
      <div
        style={{
          ...box(6, 1),
          fontSize: 40,
          lineHeight: '68px',
          letterSpacing: -1.6,
          fontWeight: 570,
          opacity: 1 - ease(f, beat.lift + 2, beat.lift + 12),
          whiteSpace: 'nowrap',
        }}
      >
        {story.quote.join(' ')}
      </div>
      <div style={{...box(0, 0, 490, 275), opacity: titleIn * (1 - fill), color: ink}}>
        <div style={{...box(27, 20), color: accent}}>
          <Icon id="quote" solid size={48} />
        </div>
        <div
          style={{
            ...box(427, 29),
            color: accent,
            transform: 'scale(' + (1 + 0.22 * Math.sin(illuminate * Math.PI)) + ')',
          }}
        >
          <Icon id="book" solid={illuminate > 0.46} size={30} />
        </div>
        <div style={{...box(34, 78), letterSpacing: -1.8, lineHeight: 1.1, fontSize: 42, fontWeight: 625}}>
          {story.quote[0]}
          <br />
          {story.quote[1]}
        </div>
        <div
          style={{
            ...box(35, 211),
            display: 'flex',
            gap: 10,
            alignItems: 'center',
            fontSize: 22,
            letterSpacing: -0.6,
            color: '#685b8c',
          }}
        >
          <Icon id="file" size={22} />
          {story.note}
        </div>
      </div>
      <div
        style={{
          ...box(-320 + 850 * ease(f, beat.arrive - 20, beat.arrive + 26), -40, 170, 400),
          transform: 'skewX(-17deg)',
          background: 'linear-gradient(90deg,transparent,#beaafa45,transparent)',
        }}
      />
      <div style={{...box(0, 0, '100%', '100%'), background: accent, opacity: fill}} />
      <div
        style={{
          ...box(0, 0, '100%', '100%'),
          background: '#af92ff',
          opacity: fill,
          clipPath: 'polygon(0 0, ' + mix(0, 84, fill) + '% 0, 0 ' + mix(0, 81.7, fill) + '%)',
        }}
      />
    </div>
  );
}
