import React from 'react';
import { AbsoluteFill, OffthreadVideo, staticFile } from 'remotion';
import { KaraokePhrase } from './KaraokePhrase';

interface Word {
  word: string;
  start: number;
  end: number;
}

interface Phrase {
  words: Word[];
  start: number;
  end: number;
}

interface SubtitledVideoProps {
  videoSrc: string;
  words: Phrase[];
}

export const SubtitledVideo: React.FC<SubtitledVideoProps> = ({ videoSrc, words }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: 'black' }}>
      <OffthreadVideo
        src={staticFile(videoSrc)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />
      {words.map((phrase, index) => (
        <KaraokePhrase
          key={index}
          words={phrase.words}
          phraseStart={phrase.start}
          phraseEnd={phrase.end}
        />
      ))}
    </AbsoluteFill>
  );
};
