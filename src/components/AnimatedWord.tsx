import React from 'react';
import { interpolate, useCurrentFrame, spring, useVideoConfig } from 'remotion';

interface AnimatedWordProps {
  word: string;
  startFrame: number;
  endFrame: number;
}

export const AnimatedWord: React.FC<AnimatedWordProps> = ({ word, startFrame, endFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Solo mostrar durante el rango de frames
  if (frame < startFrame || frame > endFrame) {
    return null;
  }

  // Animación de entrada con spring
  const springValue = spring({
    frame: frame - startFrame,
    fps,
    config: {
      damping: 12,
      stiffness: 200,
    },
  });

  // Scale de entrada (bounce effect)
  const scale = interpolate(springValue, [0, 1], [0.5, 1]);
  
  // Opacity
  const opacity = interpolate(springValue, [0, 1], [0, 1]);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 200,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          transform: `scale(${scale})`,
          opacity,
          fontFamily: 'Arial Black, sans-serif',
          fontSize: 70,
          fontWeight: 900,
          color: '#FFFFFF',
          textTransform: 'uppercase',
          textShadow: `
            0 0 10px rgba(0,0,0,0.8),
            0 4px 8px rgba(0,0,0,0.5),
            2px 2px 0 #000,
            -2px -2px 0 #000,
            2px -2px 0 #000,
            -2px 2px 0 #000
          `,
          padding: '10px 20px',
        }}
      >
        {word}
      </div>
    </div>
  );
};
