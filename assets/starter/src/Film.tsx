import React from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
import '@fontsource-variable/inter';
import {KineticText} from './components/KineticText';
import {LogoMorph} from './components/LogoMorph';
import {TextMaskReveal} from './components/TextMaskReveal';
import {Notebook} from './scenes/Notebook';
import {beat} from './motion';

export function Film() {
  const frame = useCurrentFrame();
  const [fontHandle] = React.useState(() => delayRender('Load local Inter'));
  React.useEffect(() => {
    document.fonts.load('650 40px "Inter Variable"').then(() => continueRender(fontHandle));
  }, [fontHandle]);
  return (
    <AbsoluteFill
      style={{background: '#fff', fontFamily: '"Inter Variable", sans-serif', overflow: 'hidden'}}
    >
      {frame < beat.portal + 57 && <KineticText frame={frame} />}
      {frame >= beat.portal - 3 && frame < beat.outro + 55 && (
        <TextMaskReveal frame={frame}>
          <Notebook frame={frame} />
        </TextMaskReveal>
      )}
      {frame >= beat.outro + 55 && <LogoMorph frame={frame} />}
      <Audio src={staticFile('score.wav')} />
    </AbsoluteFill>
  );
}
