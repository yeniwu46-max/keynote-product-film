// An original, deterministic score. The contact and landing use the picture's frame numbers.
import {mkdirSync, readFileSync, writeFileSync} from 'node:fs';
const story = JSON.parse(readFileSync(new URL('./src/film.json', import.meta.url), 'utf8'));
const hz = 48000;
const pcm = new Float32Array(Math.round(hz * story.frames / story.fps));
const beat = 60 / story.bpm;
function voice(at, duration, waveform) {
  const start = Math.round(at * hz);
  const count = Math.min(Math.round(duration * hz), pcm.length - start);
  for (let i = 0; i < count; i++) {
    const t = i / hz;
    const edge = Math.min(1, i / 90, (count - i) / 300);
    pcm[start+i] += waveform(t) * edge;
  }
}
const sine = (freq,t) => Math.sin(2 * Math.PI * freq * t);
const chords = [[220,261.63,329.63],[174.61,220,293.66],[196,246.94,329.63],[164.81,220,261.63],[220,293.66,349.23]];
for (const [bar,notes] of chords.entries()) {
  for (const [index,note] of notes.entries()) {
    voice(beat * 4 * bar + index * .014, beat * 4.6, t => .095 * (1-Math.exp(-18*t)) * Math.exp(-1.9*t) * (sine(note,t)+.12*sine(note*2,t)));
  }
  for (let hit=0; hit<4 && bar<4; hit++) {
    const at=(bar*4+hit)*beat;
    if (bar===0 && hit%2) continue;
    voice(at,.23,t=>.16*Math.sin(2*Math.PI*(47*t+1.25*(1-Math.exp(-34*t))))*Math.exp(-19*t));
  }
}
for (const [frame,frequency] of [[story.timing.press,1640],[story.timing.arrive,980],[story.timing.hold,659.25]]) {
  voice(frame/story.fps,.29,t=>.16*(sine(frequency,t)+.26*sine(2*frequency,t))*Math.exp(-26*t));
}
const wav=Buffer.alloc(44+pcm.length*2);
wav.write('RIFF'); wav.writeUInt32LE(wav.length-8,4); wav.write('WAVEfmt ',8);
wav.writeUInt32LE(16,16); wav.writeUInt16LE(1,20); wav.writeUInt16LE(1,22);
wav.writeUInt32LE(hz,24); wav.writeUInt32LE(hz*2,28); wav.writeUInt16LE(2,32);
wav.writeUInt16LE(16,34); wav.write('data',36); wav.writeUInt32LE(pcm.length*2,40);
for (let i=0;i<pcm.length;i++) wav.writeInt16LE(Math.round(Math.max(-.9, Math.min(.9,pcm[i]))*32767),44+i*2);
const directory=new URL('./public/',import.meta.url);
mkdirSync(directory,{recursive:true});
writeFileSync(new URL('score.wav',directory),wav);
