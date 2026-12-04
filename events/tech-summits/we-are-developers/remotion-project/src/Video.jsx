import React from 'react';
import {Composition} from 'remotion';
import {SlideDeck} from './SlideDeck';
import talkData from './data/talks.json';

export const Video = () => {
  const fps = 30;
  const totalSeconds = talkData.reduce((sum, t) => sum + t.duration, 0);
  const totalFrames = Math.max(30, Math.round(totalSeconds * fps));

  return (
    <Composition
      id="WeAreDevelopers"
      component={SlideDeck}
      durationInFrames={totalFrames}
      fps={fps}
      width={1920}
      height={1080}
    />
  );
};
