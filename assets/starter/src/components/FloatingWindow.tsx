import React from 'react';
import {beat, accent, box, ease, ink, mix, out, pop, push} from '../motion';
import {Icon} from './Icon';
import {Ribbon} from './LogoMorph';
import story from '../film.json';

const row: React.CSSProperties = {display: 'flex', alignItems: 'center', gap: 15};
export const source = {x: 428, y: 514, width: 498};
export const action = {x: 805, y: 426};
const soft = '#746e82';
const notes = ['Field notes', story.note, 'Story ideas', 'Reading list'];
const icons = ['stack', 'file', 'feather', 'book'] as const;

function Header({f}: {f: number}) {
  const pinned = f >= beat.arrive;
  return (
    <div
      style={{
        ...box(0, 0, '100%', 95),
        ...row,
        borderBottom: '1px solid #e8e6ec',
        padding: '0 44px',
        boxSizing: 'border-box',
      }}
    >
      <Ribbon size={32} />
      <b style={{fontSize: 38, letterSpacing: -2.2}}>{story.product}</b>
      <div style={{flex: 1}} />
      <Icon id="search" size={28} />
      <div style={{height: 28, width: 1, background: '#dedce6', margin: '0 15px'}} />
      <div style={{...row, gap: 11, color: pinned ? accent : ink, fontSize: 24, fontWeight: 600}}>
        <Icon id="book" solid={pinned} />
        Pinned
        <span style={{fontSize: 20, padding: '3px 10px', background: '#eeeaf7', borderRadius: 10}}>
          {pinned ? 1 : 0}
        </span>
      </div>
    </div>
  );
}

function Sidebar({f}: {f: number}) {
  const pressed = push(f, beat.open);
  return (
    <div
      style={{
        ...box(0, 95, 354, 745),
        padding: '60px 28px',
        boxSizing: 'border-box',
        background: '#f7f7fb',
        borderRight: '1px solid #eeebf2',
      }}
    >
      <div style={{...row, color: soft, fontSize: 22, fontWeight: 580, padding: '0 19px 24px'}}>
        Notebooks
        <span style={{flex: 1}} />
        <Icon id="plus" size={22} />
      </div>
      {notes.map((title, i) => {
        const selected = f >= beat.open ? i === 1 : i === 0;
        const hover = i === 1 ? ease(f, beat.open - 17, beat.open - 8) : 0;
        return (
          <div
            key={i}
            style={{
              ...row,
              height: 70,
              padding: '0 20px',
              marginBottom: 10,
              background: selected ? '#e9e2ff' : 'rgba(222,216,240,' + hover * 0.38 + ')',
              color: selected ? '#582ad9' : '#514961',
              borderRadius: 16,
              fontWeight: selected ? 650 : 510,
              letterSpacing: -0.75,
              fontSize: 25,
              transform: 'scale(' + (1 - (i === 1 ? pressed * 0.035 : 0)) + ')',
            }}
          >
            <Icon id={icons[i]} size={26} />
            {title}
          </div>
        );
      })}
      <div
        style={{
          ...box(36, 631, 277, 65),
          ...row,
          fontSize: 23,
          fontWeight: 610,
          justifyContent: 'center',
          border: '1.5px solid #dcd8e8',
          borderRadius: 16,
          background: '#fff',
        }}
      >
        <Icon id="pen" />
        New note
      </div>
    </div>
  );
}

function Recording() {
  return (
    <div
      style={{
        ...box(428, 256, 725, 78),
        ...row,
        boxSizing: 'border-box',
        borderRadius: 22,
        padding: '0 20px',
        background: '#f5f3fb',
        color: accent,
        gap: 19,
      }}
    >
      <div style={{...row, background: accent, color: 'white', borderRadius: 30, padding: 11}}>
        <Icon id="play" size={20} solid />
      </div>
      <div style={{...row, gap: 4}}>
        {Array.from({length: 67}, (_, i) => (
          <div
            key={i}
            style={{
              width: 4,
              borderRadius: 3,
              height: 6 + Math.abs(Math.sin(i * 0.73) * Math.cos(i * 0.18)) * 34,
              background: i < 24 ? accent : '#d6cdea',
            }}
          />
        ))}
      </div>
      <span style={{fontSize: 20, color: '#6c647e', fontWeight: 550}}>03:42</span>
    </div>
  );
}

function PassageTool({f}: {f: number}) {
  const show = pop(f, beat.release - 2, beat.release + 24, 1.35);
  const hover = ease(f, beat.press - 20, beat.press - 11);
  const done = f >= beat.press;
  return (
    <div
      style={{
        ...box(559, 389, 351, 74),
        ...row,
        gap: 20,
        boxSizing: 'border-box',
        padding: '8px 8px 8px 22px',
        background: '#211c30',
        color: 'white',
        borderRadius: 20,
        boxShadow: '0 13px 30px #2e18583b',
        transformOrigin: '50% 100%',
        transform: 'translateY(' + (1 - show) * 20 + 'px) scale(' + (0.72 + 0.28 * show) + ')',
        opacity:
          ease(f, beat.release - 2, beat.release + 9) * (1 - ease(f, beat.press + 9, beat.lift + 13)),
      }}
    >
      <Icon id="pen" size={25} />
      <Icon id="link" size={26} />
      <div style={{height: 30, width: 1, background: '#5a5369'}} />
      <div
        style={{
          ...row,
          gap: 8,
          flex: 1,
          background: done ? '#5228cb' : accent,
          justifyContent: 'center',
          height: 56,
          transform: 'scale(' + (1 + hover * 0.035 - push(f, beat.press) * 0.08) + ')',
          borderRadius: 14,
          fontWeight: 620,
          fontSize: 22,
          letterSpacing: -0.65,
          whiteSpace: 'nowrap',
        }}
      >
        <Icon id="book" solid={done} size={22} />
        {done ? 'Pinned' : 'Pin passage'}
      </div>
    </div>
  );
}

function Article({f}: {f: number}) {
  const opened = f >= beat.open;
  const change = opened ? 1 - out(f, beat.open, beat.open + 25) : ease(f, beat.open - 3, beat.open);
  const select = ease(f, beat.drag, beat.release);
  const lift = ease(f, beat.lift, beat.lift + 22);
  return (
    <div
      style={{...box(0, 0, 1600, 840), opacity: 1 - change, transform: 'translateY(' + change * 22 + 'px)'}}
    >
      <div style={{...box(430, 143), fontSize: 22, letterSpacing: 1, fontWeight: 610, color: '#857b99'}}>
        {opened ? 'INTERVIEW 04' : 'RESEARCH JOURNAL'}
      </div>
      <div style={{...box(424, 174), fontSize: 62, fontWeight: 710, letterSpacing: -3.8, lineHeight: 1.1}}>
        {opened ? story.note : notes[0]}
      </div>
      <Recording />
      <div
        style={{
          ...box(source.x, 373),
          opacity: 1 - ease(f, beat.release - 6, beat.release + 3) + ease(f, beat.lift + 8, beat.lift + 20),
          color: '#70697e',
          fontSize: 36,
          lineHeight: '62px',
          letterSpacing: -1.35,
        }}
      >
        {opened ? story.before : 'Listen for the unexpected.'}
      </div>
      <div
        style={{
          ...box(source.x - 6, source.y - 35, source.width * select, 70),
          borderRadius: 8,
          background: accent,
          opacity: 0.23 - 0.14 * lift,
        }}
      />
      <div
        style={{
          ...box(source.x, source.y - 34),
          lineHeight: '68px',
          fontWeight: 570,
          letterSpacing: -1.6,
          fontSize: 40,
        }}
      >
        {opened ? story.quote.join(' ') : 'Notice the small details.'}
      </div>
      <div style={{...box(source.x, 590), color: '#70697e', fontSize: 36, letterSpacing: -1.35}}>
        {opened ? story.after : 'Save the words that stay with you.'}
      </div>
      <div style={{...box(430, 718), ...row, gap: 10, fontSize: 21, color: '#6d6280'}}>
        <Icon id="feather" size={22} />
        {opened ? 'Listening notes' : 'Observation notes'}
      </div>
      {f >= beat.release - 2 && f < beat.lift + 14 && <PassageTool f={f} />}
    </div>
  );
}

function Drawer({f, open}: {f: number; open: number}) {
  const count = pop(f, beat.arrive - 3, beat.arrive + 21, 0.75);
  return (
    <div
      style={{
        ...box(1020 + 580 * (1 - open), 95, 580, 745),
        background: '#f2effa',
        borderLeft: '1px solid #e6dff3',
      }}
    >
      <div style={{...box(42, 37, 493, 66), ...row, fontWeight: 690, fontSize: 36, letterSpacing: -1.8}}>
        Pinned
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 12,
            overflow: 'hidden',
            background: '#e5dcff',
            color: '#5b2bcc',
          }}
        >
          <div
            style={{
              fontSize: 23,
              textAlign: 'center',
              fontVariantNumeric: 'tabular-nums',
              lineHeight: '38px',
              transform: 'translateY(' + -38 * count + 'px)',
            }}
          >
            0<br />1
          </div>
        </div>
        <span style={{flex: 1}} />
        <Icon id="close" size={26} />
      </div>
      <div
        style={{
          ...box(41, 130, 490, 275),
          border: '2px dashed #cec2ea',
          borderRadius: 24,
          opacity: 1 - ease(f, beat.arrive - 17, beat.arrive),
        }}
      />
    </div>
  );
}

export function FloatingWindow({frame: f}: {frame: number}) {
  const slide = ease(f, beat.lift + 16, beat.arrive - 9);
  const end = ease(f, beat.outro, beat.outro + 49);
  return (
    <div
      style={{
        ...box(0, 0, 1600, 840),
        overflow: 'hidden',
        borderRadius: 36,
        background: '#fff',
        color: ink,
        boxShadow: '0 55px 105px -26px #27105252, 0 3px 14px #1e123314',
        transform: 'perspective(2400px) rotateY(' + -22 * end + 'deg) scale(' + mix(1, 0.76, end) + ')',
        opacity: 1 - ease(f, beat.outro + 6, beat.outro + 42),
      }}
    >
      <Header f={f} />
      <div
        style={{
          opacity:
            1 -
            0.74 * ease(f, beat.lift, beat.lift + 30) -
            0.26 * ease(f, beat.lift + 32, beat.arrive - 10) +
            ease(f, beat.pullback + 8, beat.pullback + 44),
          transform: 'translateX(' + -354 * slide + 'px)',
        }}
      >
        <div style={{opacity: 1 - ease(f, beat.open + 15, beat.drag - 3)}}>
          <Sidebar f={f} />
        </div>
        <Article f={f} />
      </div>
      <Drawer f={f} open={slide} />
    </div>
  );
}
