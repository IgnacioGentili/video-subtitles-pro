import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface Word {
  word: string;
  start: number;
  end: number;
}

interface KaraokePhraseProps {
  words: Word[];
  phraseStart: number;
  phraseEnd: number;
}

export const KaraokePhrase: React.FC<KaraokePhraseProps> = ({
  words,
  phraseStart,
  phraseEnd,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const startFrame = Math.round(phraseStart * fps);
  const endFrame = Math.round(phraseEnd * fps);

  // Solo mostrar durante el rango exacto
  if (frame < startFrame || frame > endFrame) {
    return null;
  }

  const phraseSpring = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 12, stiffness: 200 },
  });

  const phraseScale = interpolate(phraseSpring, [0, 1], [0.9, 1]);
  const phraseOpacity = interpolate(phraseSpring, [0, 1], [0, 1]);

  return (
    <div
      style={{
        position: "absolute",
        bottom: 200,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        transform: `scale(${phraseScale})`,
        opacity: phraseOpacity,
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "14px",
          padding: "0 30px",
          maxWidth: "95%",
        }}
      >
        {words.map((wordData, index) => {
          const wordStartFrame = Math.round(wordData.start * fps);
          const wordEndFrame = Math.round(wordData.end * fps);

          const isActive = frame >= wordStartFrame && frame <= wordEndFrame;
          const isPast = frame > wordEndFrame;

          const color = isActive
            ? "#FFFF00"
            : isPast
              ? "#FFFFFF"
              : "rgba(255,255,255,0.6)";
          const shadow = isActive
            ? "0 0 20px #FFFF00, 0 0 40px #FFFF00, 2px 2px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000"
            : "2px 2px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000";

          return (
            <span
              key={index}
              style={{
                fontFamily: "Arial Black, sans-serif",
                fontSize: 62,
                fontWeight: 900,
                textTransform: "uppercase",
                color,
                textShadow: shadow,
                lineHeight: 1.2,
              }}
            >
              {wordData.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
