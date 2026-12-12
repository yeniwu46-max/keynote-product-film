import type {CSSProperties} from 'react';
import story from './film.json';

export const beat = story.timing;
export const accent = story.accent;
export const ink = '#201c30';
export const box = (
  left: number,
  top: number,
  width?: number | string,
  height?: number | string,
): CSSProperties => ({position: 'absolute', left, top, width, height});
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const unit = (frame: number, from: number, to: number) =>
  Math.min(1, Math.max(0, (frame - from) / (to - from)));
export const ease = (f: number, a: number, b: number) => {
  const t = unit(f, a, b);
  return t * t * t * (10 + t * (-15 + 6 * t));
};
export const out = (f: number, a: number, b: number) => 1 - Math.pow(1 - unit(f, a, b), 4);
export const pop = (f: number, a: number, b: number, strength = 1.2) => {
  const t = unit(f, a, b) - 1;
  return 1 + t * t * ((strength + 1) * t + strength);
};
export const push = (f: number, hit: number) => ease(f, hit - 5, hit) - ease(f, hit, hit + 9);
export type Point = {x: number; y: number};
export const arc = (start: Point, end: Point, t: number, bend: number): Point => ({
  x: mix(start.x, end.x, t),
  y: mix(start.y, end.y, t) - bend * Math.sin(t * Math.PI),
});
