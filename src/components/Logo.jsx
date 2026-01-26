import React from 'react';

export default function Logo({
  width = 150,
  height = 40,
  className = '',
  primary = '#ffffff',
  subtitle = '#bfc6cc',
  markWidth = 60,
  markHeight = 50,
  markSpacing = 6, // <--- kontroluje odstęp między cegłami a tekstem
  viewBoxWidth = 300,
  viewBoxHeight = 50,
}) {
  const brickTop = 5;
  const vbHeight = Math.max(viewBoxHeight, Math.ceil(markHeight + brickTop * 2 + 4));
  const wordmarkX = Math.max(0, markWidth + markSpacing - 30); // mniejszy spacing domyślnie
  const textMaxWidth = Math.max(40, viewBoxWidth - wordmarkX );

  const mainFontSize = Math.min(Math.floor(markHeight * 1.1), 36);
  const subFontSize = Math.max(9, Math.round(mainFontSize * 0.45));
  const gap = Math.max(6, Math.round(subFontSize * 1.1));
  const mainY = -Math.round(gap / 2);
  const subY = Math.round(gap);
  const brickCenterY = brickTop + markHeight / 2;

  return (
    <svg
      className={className}
      width={width}
      height={height}
      viewBox={`0 0 ${viewBoxWidth} ${vbHeight}`}
      xmlns='http://www.w3.org/2000/svg'
      role='img'
      aria-label='Podsiadly Construction'
    >
      <title>Podsiadly Construction</title>

      {/* używamy xMin żeby obrazek nie miał dodatkowego bocznego marginesu */}
      <image
        href='/images/bricks.png'
        x='0'
        y={brickTop}
        width={markWidth}
        height={markHeight}
        preserveAspectRatio='xMinYMid meet'
        aria-hidden='true'
      />

      <g transform={`translate(${wordmarkX}, ${brickCenterY})`}>
        <text
          x='0'
          y={mainY}
          textLength={String(textMaxWidth)}
          fontSize={mainFontSize}
          fontWeight='700'
          fill={primary}
          textAnchor='start'
          dominantBaseline='middle'
        >
          PODSIADLY
        </text>

        <text
          x='0'
          y={subY}
          fontFamily="Inter, system-ui, -apple-system, 'Segoe UI', Roboto, Arial"
          fontSize={subFontSize}
          fontWeight='600'
          fill={subtitle}
          textAnchor='start'
          textLength={String(textMaxWidth)}
          lengthAdjust='spacingAndGlyphs'
          dominantBaseline='middle'
        >
          CONSTRUCTION
        </text>
      </g>
    </svg>
  );
}
