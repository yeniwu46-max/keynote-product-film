import React from 'react';
import {AbsoluteFill} from 'remotion';
import {arc, beat, box, ease, ink, out, push} from '../motion';
import {action, FloatingWindow, source} from '../components/FloatingWindow';
import {CameraRig, lens} from '../components/CameraRig';
import {SmartCursor} from '../components/SmartCursor';
import {SharedElement} from '../components/SharedElement';
import {Stage} from '../components/Stage';
import story from '../film.json';

function PointerTrack({f}: {f: number}) {
  const note = {x: 210, y: 332};
  const start = {x: source.x - 6, y: source.y};
  const end = {x: start.x + source.width, y: source.y};
  const drag = ease(f, beat.drag, beat.release);
  const exit = ease(f, beat.press + 5, beat.lift + 17);
  let position = arc({x: 764, y: 641}, note, ease(f, 211, beat.open - 9), 100);
  if (f > beat.open) position = arc(note, start, ease(f, beat.open + 7, beat.drag - 6), -32);
  if (f >= beat.drag) position = arc(start, end, drag, 0);
  if (f >= beat.release) position = arc(end, action, ease(f, beat.release + 11, beat.press - 11), 25);
  return (
    <SmartCursor
      x={position.x + exit * 40}
      y={position.y + exit * 71}
      pressed={push(f, beat.open) + push(f, beat.press) + push(f, beat.drag)}
      tilt={-8 * Math.sin(ease(f, 211, beat.open - 9) * Math.PI)}
      size={1.16 - 0.38 * ease(f, beat.open + 10, beat.drag)}
      text={f >= beat.drag - 11 && f < beat.release + 9}
      alpha={ease(f, 203, 224) * (1 - exit)}
    />
  );
}

export function Notebook({frame: f}: {frame: number}) {
  const show = out(f, beat.pullback + 47, beat.pullback + 74);
  const hide = ease(f, beat.outro - 4, beat.outro + 20);
  return (
    <AbsoluteFill>
      <Stage frame={f} />
      <AbsoluteFill style={{background: '#fff', opacity: ease(f, beat.outro, beat.outro + 43)}} />
      <div
        style={{
          ...box(0, 82, 1920),
          textAlign: 'center',
          fontWeight: 670,
          letterSpacing: -4.5,
          fontSize: 91,
          color: ink,
          opacity: show * (1 - hide),
          transform: 'translateY(' + ((1 - show) * 23 - hide * 38) + 'px)',
        }}
      >
        {story.tagline}
      </div>
      <CameraRig pose={lens(f)}>
        {f < beat.outro + 42 && <FloatingWindow frame={f} />}
        {f >= beat.lift && <SharedElement frame={f} />}
        {f >= 203 && f < beat.lift + 34 && <PointerTrack f={f} />}
      </CameraRig>
    </AbsoluteFill>
  );
}
