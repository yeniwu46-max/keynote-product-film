import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {Film} from './Film';
import story from './film.json';
registerRoot(() => (
  <Composition
    id="Margin"
    component={Film}
    durationInFrames={story.frames}
    width={story.width}
    height={story.height}
    fps={story.fps}
  />
));
