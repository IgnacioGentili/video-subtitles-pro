import React from 'react';
import { Composition, staticFile } from 'remotion';
import { SubtitledVideo } from './components/SubtitledVideo';
import './index.css';

// Importamos el JSON en runtime
const wordsData = require('../public/words.json');

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SubtitledVideo"
        component={SubtitledVideo}
        durationInFrames={30 * 35}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          videoSrc: 'video.mp4',
          words: wordsData,
        }}
      />
    </>
  );
};
