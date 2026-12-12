import React from 'react';
import {beat, box, ease, mix, Point} from '../motion';

export type Pose = Point & {zoom: number; yaw: number; pitch: number; offset: number};
export function lens(f: number): Pose {
  const enter = 1 - ease(f, 178, 250);
  const reading = ease(f, beat.open + 9, beat.drag + 6);
  const follow = ease(f, beat.lift + 7, beat.arrive + 22);
  const retreat = ease(f, beat.pullback, beat.pullback + 64);
  const launch = ease(f, beat.lift, beat.arrive);
  const select = ease(f, beat.drag, beat.release);
  const atRest = 1 - retreat;
  const pan = Math.sin(Math.PI * launch);
  return {
    x: mix(mix(800, 748 + 49 * select, reading), 1307, follow) * atRest + 800 * retreat,
    y: mix(mix(420, 407, reading), 406, follow) * atRest + 420 * retreat - 88 * pan,
    zoom: mix(mix(1 + 0.42 * enter, 1.92, reading) - 0.46 * pan, 1.74, follow) * atRest + 0.84 * retreat,
    yaw:
      (-5.8 * (1 - reading) + 7 * pan) * atRest +
      2.4 * retreat * (1 - ease(f, beat.outro, beat.outro + 28)),
    pitch: (3.6 * (1 - reading) - 2.3 * pan) * atRest,
    offset: 85 * retreat + 74 * enter,
  };
}

export function CameraRig({pose, children}: {pose: Pose; children: React.ReactNode}) {
  const {x, y, zoom, yaw, pitch, offset} = pose;
  return (
    <div
      style={{
        ...box(960, 540 + offset),
        transformOrigin: '0 0',
        transform:
          yaw === 0 && pitch === 0
            ? 'scale(' + zoom + ')'
            : 'perspective(3400px) rotateY(' + yaw + 'deg) rotateX(' + pitch + 'deg) scale(' + zoom + ')',
      }}
    >
      <div style={{...box(-x, -y, 1600, 840)}}>{children}</div>
    </div>
  );
}
