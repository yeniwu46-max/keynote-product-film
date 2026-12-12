// Original stereo score for Margin. The synth is deterministic, including the noise layers.
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
const story = JSON.parse(readFileSync(new URL('./src/film.json', import.meta.url), 'utf8'));
const rate = 48000;
const samples = Math.round((rate * story.frames) / story.fps);
const left = new Float32Array(samples);
const right = new Float32Array(samples);
const beat = 60 / story.bpm;
const at = (frame) => frame / story.fps;
const note = (midi) => 440 * 2 ** ((midi - 69) / 12);
const wave = (cycles) => Math.sin(Math.PI * 2 * cycles);
let state = 172421;
function noise() {
  state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
  return state / 2147483648 - 1;
}

function sound(start, duration, pan, level, signal, endPan = pan) {
  const first = Math.round(start * rate);
  const length = Math.round(duration * rate);
  for (let i = 0; i < length && first + i < samples; i++) {
    const position = i / length;
    const balance = pan + position * (endPan - pan);
    const edge = Math.min(1, i / 60, (length - i) / 400);
    const v = level * edge * signal(i / rate, position);
    left[first + i] += v * Math.sqrt((1 - balance) / 2);
    right[first + i] += v * Math.sqrt((1 + balance) / 2);
  }
}

function key(start, pitch, amp, pan, length = 1.6) {
  const hz = note(pitch);
  sound(start, length, pan, amp, (t, u) => {
    const hammer = 0.68 * Math.exp(-19 * t) * wave(hz * 2.004 * t);
    const tone = wave(t * hz + hammer) + 0.26 * wave(t * hz * 1.002) + 0.11 * wave(3 * t * hz);
    return tone * (1 - Math.exp(-340 * t)) * Math.exp(-3.8 * t) * (1 - u * u);
  });
}

function kick(start, level) {
  sound(start, 0.42, 0, level, (t) => {
    const sweep = 49 * t + 1.63 * (1 - Math.exp(-44 * t));
    return Math.tanh(1.3 * wave(sweep)) * Math.exp(-11 * t) + 0.19 * noise() * Math.exp(-330 * t);
  });
}
function brush(start, duration, pan, volume, endPan) {
  volume *= 0.59;
  let soft = 0;
  let body = 0;
  sound(
    start,
    duration,
    pan,
    volume,
    (t, u) => {
      soft += (0.05 + 0.32 * Math.sin(Math.PI * u)) * (noise() - soft);
      body += 0.02 * (soft - body);
      return (soft - body) * Math.sin(Math.PI * u) ** 3;
    },
    endPan,
  );
}
function click(frame, pan) {
  sound(
    at(frame),
    0.084,
    pan,
    0.31,
    (t) => (0.72 * wave(1030 * t) + 0.42 * wave(1670 * t) + noise() * 0.85) * Math.exp(-119 * t),
  );
  sound(at(frame) + 0.047, 0.046, pan, 0.13, (t) => (noise() + wave(2220 * t)) * Math.exp(-134 * t));
}

// Eight bars. The motif clears space at the selection, then answers itself at the landing.
const bars = [
  [38, 57, 61, 64, 66],
  [35, 54, 57, 61, 64],
  [31, 54, 57, 59, 62],
  [33, 52, 57, 59, 61],
  [35, 54, 57, 61, 62],
  [31, 50, 54, 57, 59],
  [33, 52, 57, 59, 64],
  [38, 54, 57, 61, 64],
];
for (const [bar, [bass, ...chord]] of bars.entries()) {
  const start = bar * 4 * beat;
  for (const [index, midi] of chord.entries()) {
    const hz = note(midi);
    const pan = (index % 2 ? 1 : -1) * (0.32 + index * 0.09);
    sound(start, beat * 4.8, pan, 0.053, (t, u) => {
      const envelope = (1 - Math.exp(-8 * t)) * (1 - u) ** 1.1;
      return (wave(hz * t) + 0.45 * wave(hz * 0.997 * t) + 0.15 * wave(2 * hz * t)) * envelope;
    });
    key(start + index * 0.016, midi, 0.078, -pan, 1.9);
  }
  const bassHz = note(bass);
  for (const pos of bar === 7 ? [0] : [0, 1.75, 2.5]) {
    sound(
      start + beat * pos,
      0.63,
      0,
      0.19,
      (t, u) => (wave(bassHz * t) + 0.39 * wave(bassHz * 2 * t)) * (1 - Math.exp(-30 * t)) * (1 - u) ** 2,
    );
  }
}
for (const pulse of [
  0.5, 2, 3, 4.75, 6, 7.5, 8, 9, 10, 11, 12, 14, 15, 16, 17.5, 19, 20, 21.5, 22, 24, 25.5, 27, 28,
]) {
  kick(pulse * beat, pulse % 4 === 0 ? 0.42 : 0.32);
}
for (let i = 6; i < 55; i++) {
  if (i % 4 === 0 || (i > 27 && i < 32)) continue;
  const pan = i % 2 ? -0.45 : 0.38;
  let previous = 0;
  sound((beat * i) / 2, 0.1, pan, i % 2 ? 0.055 : 0.026, (t) => {
    const value = noise();
    const hat = (value - previous) * Math.exp(-47 * t);
    previous = value;
    return hat;
  });
}
for (const b of [3, 7, 11, 13, 17, 21, 23, 25]) {
  sound(beat * b, 0.23, -0.14, 0.103, (t) => (noise() + 0.5 * wave(201 * t)) * Math.exp(-21 * t));
  brush(beat * b, 0.17, 0.11, 0.052, 0.4);
}
const melody = [
  [1, 78],
  [1.75, 81],
  [3, 76],
  [5, 73],
  [6.5, 71],
  [8, 74],
  [9.5, 78],
  [10.75, 76],
  [12, 73],
  [12.5, 71],
  [16, 74],
  [16.75, 76],
  [17.5, 78],
  [18, 81],
  [20.5, 78],
  [21, 74],
  [22.5, 76],
  [24, 73],
  [25, 71],
  [26, 69],
];
for (const [b, midi] of melody) {
  const pan = 0.29 * Math.cos(b * 2);
  key(b * beat, midi, 0.13, pan);
  key((b + 0.75) * beat, midi, 0.034, -pan * 2);
}
const cue = story.timing;
brush(0.06, 0.66, -0.4, 0.15, 0.56);
brush(1.01, 0.39, 0.62, 0.115, -0.28);
brush(1.71, 0.53, -0.63, 0.091, 0.72);
brush(at(cue.portal), 0.96, -0.52, 0.18, 0.55);
brush(at(cue.drag), at(cue.release - cue.drag), -0.75, 0.093, 0.78);
brush(at(cue.lift), 1.48, -0.92, 0.162, 0.92);
brush(at(cue.pullback) - 0.1, 1.04, 0.48, 0.105, -0.41);
brush(at(cue.outro), 0.87, 0.64, 0.136, -0.19);
click(cue.open, -0.42);
click(cue.press, 0.2);
key(at(cue.release), 83, 0.124, -0.19, 0.29);
key(at(cue.arrive), 86, 0.21, 0.53);
key(at(cue.arrive) + 0.099, 81, 0.16, 0.31);
for (const [offset, midi] of [
  [-0.55, 69],
  [-0.29, 76],
  [0, 78],
])
  key(at(cue.lock) + offset, midi, 0.23, 0.02, 1.67);

// Short stereo early reflections, soft peak control and an exact tail.
const wav = Buffer.alloc(44 + samples * 4);
wav.write('RIFF');
wav.writeUInt32LE(wav.length - 8, 4);
wav.write('WAVEfmt ', 8);
wav.writeUInt32LE(16, 16);
wav.writeUInt16LE(1, 20);
wav.writeUInt16LE(2, 22);
wav.writeUInt32LE(rate, 24);
wav.writeUInt32LE(rate * 4, 28);
wav.writeUInt16LE(4, 32);
wav.writeUInt16LE(16, 34);
wav.write('data', 36);
wav.writeUInt32LE(samples * 4, 40);
for (let i = 0; i < samples; i++) {
  if (i >= 3901) {
    left[i] += 0.123 * right[i - 3901];
    right[i] += 0.114 * left[i - 3067];
  }
  const fade = Math.min(1, (samples - i) / (rate * 0.46));
  wav.writeInt16LE(Math.round(26700 * fade * Math.tanh(1.72 * left[i])), 44 + 4 * i);
  wav.writeInt16LE(Math.round(26700 * fade * Math.tanh(1.72 * right[i])), 46 + 4 * i);
}
mkdirSync(new URL('./public/', import.meta.url), {recursive: true});
writeFileSync(new URL('./public/score.wav', import.meta.url), wav);
